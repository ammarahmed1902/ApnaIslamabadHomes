import { success } from "@/lib/server/api";
import {
  ADMIN_ROLES,
  MEDIA_ROLES,
  requireRoles,
  requireUser,
} from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { ApiError, errorResponse } from "@/lib/server/errors";
import { getMediaBinding } from "@/lib/server/runtime";
import { requireSameOrigin } from "@/lib/server/security";
import {
  deleteManagedMedia,
  findMedia,
} from "@/lib/server/services/media";
import { idSchema } from "@/lib/validation/common";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: Context) {
  try {
    const database = await getDatabase();
    const { id: rawId } = await context.params;
    const id = idSchema.parse(rawId);
    const media = await findMedia(database, id);
    if (media.visibility !== "PUBLIC") {
      let user;
      try {
        user = await requireUser(request, database);
      } catch (error) {
        if (
          error instanceof ApiError &&
          (error.status === 401 || error.status === 403)
        ) {
          throw new ApiError(404, "NOT_FOUND", "Media not found.");
        }
        throw error;
      }
      const isAdmin = user.roles.some((role) =>
        ADMIN_ROLES.includes(role as "SUPER_ADMIN" | "ADMIN"),
      );
      if (user.id !== media.uploadedBy && !isAdmin) {
        throw new ApiError(404, "NOT_FOUND", "Media not found.");
      }
    }
    const object = await getMediaBinding().get(media.objectKey);
    if (!object) throw new ApiError(404, "NOT_FOUND", "Media not found.");
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);
    headers.set("x-content-type-options", "nosniff");
    headers.set(
      "cache-control",
      media.visibility === "PUBLIC"
        ? "public, max-age=31536000, immutable"
        : "private, no-store",
    );
    return new Response(object.body, { headers });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    const actor = await requireRoles(request, database, MEDIA_ROLES);
    const { id: rawId } = await context.params;
    const id = idSchema.parse(rawId);
    const media = await findMedia(database, id);
    const isAdmin = actor.roles.some((role) =>
      ADMIN_ROLES.includes(role as "SUPER_ADMIN" | "ADMIN"),
    );
    if (media.uploadedBy !== actor.id && !isAdmin) {
      throw new ApiError(
        403,
        "FORBIDDEN",
        "You do not have permission to delete this image.",
      );
    }
    await deleteManagedMedia(database, getMediaBinding(), id);
    return success({}, { message: "Image deleted." });
  } catch (error) {
    return errorResponse(error);
  }
}
