import type { ZodType } from "zod";
import { ApiError } from "./errors";

const MAX_JSON_BYTES = 1_000_000;

export async function parseJson<T>(
  request: Request,
  schema: ZodType<T>,
): Promise<T> {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_JSON_BYTES) {
    throw new ApiError(413, "PAYLOAD_TOO_LARGE", "The request is too large.");
  }
  let value: unknown;
  try {
    value = await request.json();
  } catch {
    throw new ApiError(400, "INVALID_JSON", "A valid JSON body is required.");
  }
  return schema.parse(value);
}

export function parseQuery<T>(request: Request, schema: ZodType<T>): T {
  const values = Object.fromEntries(new URL(request.url).searchParams.entries());
  return schema.parse(values);
}

export function success(
  data: Record<string, unknown> = {},
  options: { status?: number; message?: string } = {},
): Response {
  return Response.json(
    { ...(options.message ? { message: options.message } : {}), ...data },
    { status: options.status ?? 200 },
  );
}
