import type { ZodType } from "zod";
import { ApiError } from "./errors";

const MAX_JSON_BYTES = 1_000_000;

async function readBoundedBody(
  request: Request,
  maximumBytes: number,
  tooLargeError: ApiError,
): Promise<ArrayBuffer> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > maximumBytes) {
      throw tooLargeError;
    }
  }

  if (!request.body) return new ArrayBuffer(0);

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maximumBytes) {
        try {
          await reader.cancel();
        } catch {
          // The size violation remains authoritative even if cancellation fails.
        }
        throw tooLargeError;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body.buffer;
}

export async function parseJson<T>(
  request: Request,
  schema: ZodType<T>,
): Promise<T> {
  const tooLargeError = new ApiError(
    413,
    "PAYLOAD_TOO_LARGE",
    "The request is too large.",
  );
  let value: unknown;
  try {
    const body = await readBoundedBody(request, MAX_JSON_BYTES, tooLargeError);
    value = JSON.parse(new TextDecoder().decode(body));
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(400, "INVALID_JSON", "A valid JSON body is required.");
  }
  return schema.parse(value);
}

export async function parseFormData(
  request: Request,
  maximumBytes: number,
  tooLargeError: ApiError,
): Promise<FormData> {
  const body = await readBoundedBody(request, maximumBytes, tooLargeError);
  const headers = new Headers(request.headers);
  headers.delete("content-length");
  const boundedRequest = new Request(request.url, {
    method: request.method,
    headers,
    body,
  });
  return boundedRequest.formData();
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
