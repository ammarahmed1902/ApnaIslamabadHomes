import { env } from "cloudflare:workers";

type RuntimeBindings = {
  DB?: D1Database;
  MEDIA?: R2Bucket;
  APNA_ADMIN_EMAILS?: string;
};

function bindings(): RuntimeBindings {
  return env as unknown as RuntimeBindings;
}

export function getD1Binding(): D1Database {
  const database = bindings().DB;
  if (!database) {
    throw new Error("D1_BINDING_UNAVAILABLE");
  }
  return database;
}

export function getMediaBinding(): R2Bucket {
  const bucket = bindings().MEDIA;
  if (!bucket) {
    throw new Error("R2_BINDING_UNAVAILABLE");
  }
  return bucket;
}

export function configuredAdminEmails(): ReadonlySet<string> {
  const value = bindings().APNA_ADMIN_EMAILS ?? "";
  return new Set(
    value
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean),
  );
}
