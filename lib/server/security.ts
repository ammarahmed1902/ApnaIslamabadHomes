import { ApiError } from "./errors";

const encoder = new TextEncoder();

export async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export async function makeDedupeKey(
  namespace: string,
  parts: Array<string | null | undefined>,
  windowMilliseconds = 10 * 60 * 1_000,
): Promise<string> {
  const window = Math.floor(Date.now() / windowMilliseconds);
  const normalized = parts.map((part) => part?.trim().toLowerCase() ?? "");
  return sha256([namespace, window, ...normalized].join("|"));
}

function clientAddress(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

export function requireSameOrigin(request: Request): void {
  const origin = request.headers.get("origin");
  if (!origin) return;
  let requestOrigin: string;
  try {
    requestOrigin = new URL(request.url).origin;
  } catch {
    throw new ApiError(400, "INVALID_REQUEST", "The request is invalid.");
  }
  if (origin !== requestOrigin) {
    throw new ApiError(403, "INVALID_ORIGIN", "The request origin is not allowed.");
  }
}

export async function enforceRateLimit(
  database: D1Database,
  request: Request,
  scope: string,
  limit: number,
  windowSeconds: number,
  options: { principal?: string } = {},
): Promise<void> {
  const nowInSeconds = Math.floor(Date.now() / 1_000);
  await database
    .prepare(
      `DELETE FROM request_rate_limits
       WHERE key IN (
         SELECT key FROM request_rate_limits
         WHERE expires_at <= ?
         ORDER BY expires_at ASC
         LIMIT 50
       )`,
    )
    .bind(nowInSeconds)
    .run();

  const window = Math.floor(Date.now() / (windowSeconds * 1_000));
  const principal = options.principal?.trim();
  const discriminator = principal
    ? `principal:${principal}`
    : `address:${clientAddress(request)}`;
  const key = await sha256(`${scope}|${discriminator}|${window}`);
  const expiresAt = (window + 1) * windowSeconds;
  const row = await database
    .prepare(
      `INSERT INTO request_rate_limits (key, count, expires_at)
       VALUES (?, 1, ?)
       ON CONFLICT(key) DO UPDATE SET count = count + 1
       RETURNING count`,
    )
    .bind(key, expiresAt)
    .first<{ count: number }>();
  if ((row?.count ?? 1) > limit) {
    throw new ApiError(
      429,
      "RATE_LIMITED",
      "Too many requests. Please wait a few minutes and try again.",
    );
  }
}
