import { parseJson, success } from "@/lib/server/api";
import { MEDIA_ROLES, requireRoles } from "@/lib/server/auth";
import { getDatabase } from "@/lib/server/db";
import { ApiError, errorResponse } from "@/lib/server/errors";
import { getMediaBinding } from "@/lib/server/runtime";
import { requireSameOrigin } from "@/lib/server/security";
import { storeManagedMedia } from "@/lib/server/services/media";
import {
  MAX_MEDIA_BYTES,
  mediaMetadataSchema,
} from "@/lib/validation/media";

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const database = await getDatabase();
    const actor = await requireRoles(request, database, MEDIA_ROLES);
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentLength > MAX_MEDIA_BYTES + 500_000) {
      throw new ApiError(413, "FILE_TOO_LARGE", "The image must be smaller than 10 MB.");
    }
    if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) {
      throw new ApiError(
        415,
        "MULTIPART_REQUIRED",
        "Upload the image using multipart form data.",
      );
    }
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      throw new ApiError(400, "INVALID_FORM_DATA", "The image upload is invalid.");
    }
    const value = formData.get("file");
    if (!(value instanceof File)) {
      throw new ApiError(422, "FILE_REQUIRED", "Choose an image to upload.");
    }
    const metadataRequest = new Request(request.url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        altText: formData.get("altText") || undefined,
        visibility: formData.get("visibility") || undefined,
      }),
    });
    const metadata = await parseJson(metadataRequest, mediaMetadataSchema);
    const media = await storeManagedMedia(database, getMediaBinding(), value, {
      uploadedBy: actor.id,
      ...metadata,
    });
    return success({ media }, { status: 201, message: "Image uploaded." });
  } catch (error) {
    return errorResponse(error);
  }
}
