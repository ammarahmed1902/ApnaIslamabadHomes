import type { roleNames } from "@/db/schema";
import { chatGPTSignInPath } from "@/app/chatgpt-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDatabase } from "./db";
import { ApiError } from "./errors";
import { configuredAdminEmails } from "./runtime";

export type RoleName = (typeof roleNames)[number];

export type AuthenticatedUser = {
  id: string;
  email: string;
  fullName: string | null;
  roles: RoleName[];
};

function decodeFullName(request: Request): string | null {
  const encoded = request.headers.get("oai-authenticated-user-full-name");
  if (
    !encoded ||
    request.headers.get("oai-authenticated-user-full-name-encoding") !==
      "percent-encoded-utf-8"
  ) {
    return null;
  }
  try {
    return decodeURIComponent(encoded).slice(0, 160);
  } catch {
    return null;
  }
}

async function syncIdentity(
  request: Request,
  database: D1Database,
): Promise<AuthenticatedUser | null> {
  const id = request.headers.get("oai-authenticated-user-id")?.trim();
  const email = request.headers
    .get("oai-authenticated-user-email")
    ?.trim()
    .toLowerCase();
  if (!id || !email) return null;
  if (id.length > 255 || email.length > 254) {
    throw new ApiError(401, "INVALID_IDENTITY", "Sign in again to continue.");
  }

  const fullName = decodeFullName(request);
  const now = new Date().toISOString();
  await database
    .prepare(
      `INSERT INTO users (id, email, full_name, last_seen_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         email = excluded.email,
         full_name = COALESCE(excluded.full_name, users.full_name),
         last_seen_at = excluded.last_seen_at,
         updated_at = excluded.updated_at`,
    )
    .bind(id, email, fullName, now, now, now)
    .run();

  if (configuredAdminEmails().has(email)) {
    await database
      .prepare(
        "INSERT OR IGNORE INTO user_roles (user_id, role_name) VALUES (?, 'SUPER_ADMIN')",
      )
      .bind(id)
      .run();
  }

  const roleRows = await database
    .prepare("SELECT role_name AS roleName FROM user_roles WHERE user_id = ?")
    .bind(id)
    .all<{ roleName: RoleName }>();
  return {
    id,
    email,
    fullName,
    roles: roleRows.results.map((row) => row.roleName),
  };
}

export async function optionalUser(
  request: Request,
  database: D1Database,
): Promise<AuthenticatedUser | null> {
  return syncIdentity(request, database);
}

export async function requireUser(
  request: Request,
  database: D1Database,
): Promise<AuthenticatedUser> {
  const user = await syncIdentity(request, database);
  if (!user) {
    throw new ApiError(401, "AUTHENTICATION_REQUIRED", "Sign in to continue.");
  }
  const active = await database
    .prepare("SELECT active FROM users WHERE id = ?")
    .bind(user.id)
    .first<{ active: number }>();
  if (!active?.active) {
    throw new ApiError(403, "ACCOUNT_DISABLED", "This account is disabled.");
  }
  return user;
}

export async function requireRoles(
  request: Request,
  database: D1Database,
  allowedRoles: readonly RoleName[],
): Promise<AuthenticatedUser> {
  const user = await requireUser(request, database);
  if (!user.roles.some((role) => allowedRoles.includes(role))) {
    throw new ApiError(
      403,
      "FORBIDDEN",
      "You do not have permission to perform this action.",
    );
  }
  return user;
}

export const ADMIN_ROLES = ["SUPER_ADMIN", "ADMIN"] as const;
export const MEDIA_ROLES = [
  "SUPER_ADMIN",
  "ADMIN",
  "AGENT",
  "EDITOR",
] as const;

export type AdminPageUser = {
  userId: string;
  email: string;
  displayName: string;
  role: "SUPER_ADMIN" | "ADMIN";
};

export async function requireAdminUser(
  returnTo = "/admin",
): Promise<AdminPageUser> {
  const requestHeaders = await headers();
  const request = new Request("https://site.local/admin", {
    headers: new Headers(requestHeaders),
  });
  const database = await getDatabase();
  const user = await optionalUser(request, database);
  if (!user) redirect(chatGPTSignInPath(returnTo));

  const account = await database
    .prepare("SELECT active FROM users WHERE id = ?")
    .bind(user.id)
    .first<{ active: number }>();
  if (!account?.active) redirect("/?access=denied");

  const role = user.roles.includes("SUPER_ADMIN")
    ? "SUPER_ADMIN"
    : user.roles.includes("ADMIN")
      ? "ADMIN"
      : null;
  if (!role) redirect("/?access=denied");

  return {
    userId: user.id,
    email: user.email,
    displayName: user.fullName ?? user.email,
    role,
  };
}
