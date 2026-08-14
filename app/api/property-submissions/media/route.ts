import { z } from "zod";
import { success } from "@/lib/server/api";
import { ADMIN_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { ApiError, errorResponse } from "@/lib/server/errors";
import { getMediaBinding } from "@/lib/server/runtime";
import { enforceRateLimit, requireSameOrigin } from "@/lib/server/security";
import {
  MAX_SUBMISSION_TOTAL_BYTES,
  stageSubmissionImages,
} from "@/lib/server/services/media";

const imageKeySchema = z
  .string()
  .min(20)
  .max(240)
  .regex(/^submissions\/pending\/[a-f0-9-]+\.(?:jpe?g|png|webp)$/);

export async function GET(request: Request) {
  try {
    const database = await getDatabase();
    await requireRoles(request, database, ADMIN_ROLES);
    const key = imageKeySchema.parse(new URL(request.url).searchParams.get("key"));
    const upload = await database
      .prepare(
        `SELECT object_key AS objectKey FROM submission_uploads
         WHERE object_key = ? AND claimed_submission_id IS NOT NULL`,
      )
      .bind(key)
      .first<{ objectKey: string }>();
    if (!upload) {
      throw new ApiError(404, "NOT_FOUND", "Submission image not found.");
    }
    const object = await getMediaBinding().get(upload.objectKey);
    if (!object) {
      throw new ApiError(404, "NOT_FOUND", "Submission image not found.");
    }
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);
    headers.set("cache-control", "private, no-store");
    headers.set("x-content-type-options", "nosniff");
    return new Response(object.body, { headers });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    await enforceRateLimit(database, request, "property-submission-media", 4, 60 * 60);
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentLength > MAX_SUBMISSION_TOTAL_BYTES + 1_000_000) {
      throw new ApiError(
        413,
        "UPLOAD_TOO_LARGE",
        "The combined image upload must be smaller than 32 MB.",
      );
    }
    if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) {
      throw new ApiError(
        415,
        "MULTIPART_REQUIRED",
        "Upload images using multipart form data.",
      );
    }
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      throw new ApiError(400, "INVALID_FORM_DATA", "The image upload is invalid.");
    }
    const values = [
      ...formData.getAll("images"),
      ...formData.getAll("files"),
      ...formData.getAll("file"),
    ];
    const files = values.filter((value): value is File => value instanceof File);
    if (files.length !== values.length) {
      throw new ApiError(422, "INVALID_FILE", "Only image files can be uploaded.");
    }
    const keys = await stageSubmissionImages(
      database,
      getMediaBinding(),
      files,
    );
    return success(
      { keys },
      { status: 201, message: "Property images uploaded." },
    );
  } catch (error) {
    return errorResponse(error);
  }
}
