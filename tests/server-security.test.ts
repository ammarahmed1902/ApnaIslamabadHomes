import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";
import { parseFormData, parseJson } from "../lib/server/api";
import { ApiError } from "../lib/server/errors";
import { enforceRateLimit } from "../lib/server/security";
import { stageSubmissionImages } from "../lib/server/services/media";

type RecordedStatement = {
  query: string;
  bindings: unknown[];
};

function result<T>(results: T[] = []): D1Result<T> {
  return {
    results,
    success: true,
    meta: { changes: 0, rows_read: 0, rows_written: 0 },
  };
}

class RateLimitDatabase {
  readonly statements: RecordedStatement[] = [];

  constructor(private readonly returnedCount = 1) {}

  prepare(query: string): D1PreparedStatement {
    const record = { query, bindings: [] as unknown[] };
    this.statements.push(record);
    const statement: D1PreparedStatement = {
      bind: (...values: unknown[]) => {
        record.bindings = values;
        return statement;
      },
      first: async <T>() =>
        ({ count: this.returnedCount }) as T,
      run: async <T>() => result<T>(),
      all: async <T>() => result<T>(),
      raw: async <T>() => [] as T[],
    };
    return statement;
  }

  batch = async <T>() => [result<T>()];
  exec = async () => ({ count: 0, duration: 0 });
}

test("JSON parsing enforces the actual streamed byte count", async () => {
  const body = JSON.stringify({ value: "x".repeat(1_000_000) });
  const request = new Request("https://example.test/api", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "content-length": "1",
    },
    body,
  });

  await assert.rejects(
    () => parseJson(request, z.object({ value: z.string() })),
    (error: unknown) =>
      error instanceof ApiError &&
      error.status === 413 &&
      error.code === "PAYLOAD_TOO_LARGE",
  );
});

test("JSON parsing preserves valid request behavior", async () => {
  const request = new Request("https://example.test/api", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ value: "safe" }),
  });

  assert.deepEqual(
    await parseJson(request, z.object({ value: z.string() })),
    { value: "safe" },
  );
});

test("multipart parsing counts actual bytes without a Content-Length header", async () => {
  const body = new TextEncoder().encode("x".repeat(2_000));
  const request = new Request("https://example.test/upload", {
    method: "POST",
    headers: { "content-type": "multipart/form-data; boundary=test" },
    body: new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(body);
        controller.close();
      },
    }),
    duplex: "half",
  } as RequestInit & { duplex: "half" });
  const tooLarge = new ApiError(413, "UPLOAD_TOO_LARGE", "Upload too large.");

  await assert.rejects(
    () => parseFormData(request, 512, tooLarge),
    (error: unknown) =>
      error instanceof ApiError &&
      error.status === 413 &&
      error.code === "UPLOAD_TOO_LARGE",
  );
});

test("multipart parsing preserves valid form fields", async () => {
  const formData = new FormData();
  formData.set("note", "safe");
  const request = new Request("https://example.test/upload", {
    method: "POST",
    body: formData,
  });

  const parsed = await parseFormData(
    request,
    10_000,
    new ApiError(413, "UPLOAD_TOO_LARGE", "Upload too large."),
  );
  assert.equal(parsed.get("note"), "safe");
});

test("rate limiting cleans a bounded batch and keys authenticated limits by principal", async () => {
  const firstDatabase = new RateLimitDatabase();
  await enforceRateLimit(
    firstDatabase as unknown as D1Database,
    new Request("https://example.test/upload", {
      headers: { "cf-connecting-ip": "192.0.2.10" },
    }),
    "managed-media",
    30,
    3_600,
    { principal: "user-123" },
  );

  assert.match(firstDatabase.statements[0].query, /DELETE FROM request_rate_limits/);
  assert.match(firstDatabase.statements[0].query, /LIMIT 50/);
  const firstKey = firstDatabase.statements[1].bindings[0];

  const samePrincipalDatabase = new RateLimitDatabase();
  await enforceRateLimit(
    samePrincipalDatabase as unknown as D1Database,
    new Request("https://example.test/upload", {
      headers: { "cf-connecting-ip": "198.51.100.20" },
    }),
    "managed-media",
    30,
    3_600,
    { principal: "user-123" },
  );
  assert.equal(samePrincipalDatabase.statements[1].bindings[0], firstKey);

  const otherPrincipalDatabase = new RateLimitDatabase();
  await enforceRateLimit(
    otherPrincipalDatabase as unknown as D1Database,
    new Request("https://example.test/upload", {
      headers: { "cf-connecting-ip": "192.0.2.10" },
    }),
    "managed-media",
    30,
    3_600,
    { principal: "user-456" },
  );
  assert.notEqual(otherPrincipalDatabase.statements[1].bindings[0], firstKey);
});

test("rate limiting preserves the existing 429 error", async () => {
  const database = new RateLimitDatabase(2);
  await assert.rejects(
    () =>
      enforceRateLimit(
        database as unknown as D1Database,
        new Request("https://example.test/contact"),
        "contact",
        1,
        60,
      ),
    (error: unknown) =>
      error instanceof ApiError &&
      error.status === 429 &&
      error.code === "RATE_LIMITED",
  );
});

test("staged-upload cleanup includes expired claimed objects", async () => {
  const statements: RecordedStatement[] = [];
  const database = {
    prepare(query: string) {
      const record = { query, bindings: [] as unknown[] };
      statements.push(record);
      const statement: D1PreparedStatement = {
        bind: (...values: unknown[]) => {
          record.bindings = values;
          return statement;
        },
        first: async <T>() => null as T | null,
        run: async <T>() => result<T>(),
        all: async <T>() =>
          result<T>([
            { objectKey: "submissions/pending/unclaimed.jpg" } as T,
            { objectKey: "submissions/pending/claimed.jpg" } as T,
          ]),
        raw: async <T>() => [] as T[],
      };
      return statement;
    },
    batch: async <T>() => [result<T>()],
    exec: async () => ({ count: 0, duration: 0 }),
  } satisfies D1Database;
  const deleted: Array<string | string[]> = [];
  const bucket = {
    put: async () => null,
    get: async () => null,
    head: async () => null,
    delete: async (keys: string | string[]) => {
      deleted.push(keys);
    },
  } satisfies R2Bucket;
  const file = new File(
    [new Uint8Array([0xff, 0xd8, 0xff, 0xd9])],
    "property.jpg",
    { type: "image/jpeg" },
  );

  await stageSubmissionImages(database, bucket, [file]);

  const cleanupSelect = statements.find((statement) =>
    statement.query.includes("SELECT object_key AS objectKey"),
  );
  assert.ok(cleanupSelect);
  assert.doesNotMatch(cleanupSelect.query, /claimed_submission_id IS NULL/);
  assert.deepEqual(deleted[0], [
    "submissions/pending/unclaimed.jpg",
    "submissions/pending/claimed.jpg",
  ]);
});
