import {
  allowedMediaTypes,
  MAX_MEDIA_BYTES,
} from "@/lib/validation/media";
import { ApiError } from "../errors";

const SUBMISSION_MEDIA_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
export const MAX_SUBMISSION_FILES = 8;
export const MAX_SUBMISSION_FILE_BYTES = 8 * 1024 * 1024;
export const MAX_SUBMISSION_TOTAL_BYTES = 32 * 1024 * 1024;

const extensionByType: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

function cleanOriginalName(name: string): string {
  return Array.from(name.normalize("NFKC"))
    .filter((character) => {
      const codePoint = character.codePointAt(0) ?? 0;
      return codePoint >= 32 && codePoint !== 127;
    })
    .join("")
    .replace(/[\\/]/g, "-")
    .slice(0, 180);
}

function matchesSignature(bytes: Uint8Array, contentType: string): boolean {
  if (contentType === "image/jpeg") {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (contentType === "image/png") {
    return [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every(
      (value, index) => bytes[index] === value,
    );
  }
  if (contentType === "image/webp") {
    return (
      new TextDecoder().decode(bytes.slice(0, 4)) === "RIFF" &&
      new TextDecoder().decode(bytes.slice(8, 12)) === "WEBP"
    );
  }
  if (contentType === "image/avif") {
    const header = new TextDecoder().decode(bytes.slice(4, 32));
    return header.includes("ftypavif") || header.includes("ftypavis");
  }
  return false;
}

async function readValidatedImage(
  file: File,
  allowedTypes: ReadonlySet<string>,
  maximumBytes: number,
): Promise<ArrayBuffer> {
  if (!file.size || file.size > maximumBytes) {
    throw new ApiError(
      413,
      "FILE_TOO_LARGE",
      `Each image must be smaller than ${Math.floor(maximumBytes / 1024 / 1024)} MB.`,
    );
  }
  if (!allowedTypes.has(file.type)) {
    throw new ApiError(
      415,
      "UNSUPPORTED_MEDIA_TYPE",
      allowedTypes.has("image/avif")
        ? "Upload a JPEG, PNG, WebP, or AVIF image."
        : "Upload a JPEG, PNG, or WebP image.",
    );
  }
  const bytes = await file.arrayBuffer();
  if (!matchesSignature(new Uint8Array(bytes).slice(0, 32), file.type)) {
    throw new ApiError(
      422,
      "INVALID_IMAGE",
      "The uploaded file is not a valid image.",
    );
  }
  return bytes;
}

export async function storeManagedMedia(
  database: D1Database,
  bucket: R2Bucket,
  file: File,
  options: {
    uploadedBy: string;
    altText?: string;
    visibility: "PUBLIC" | "PRIVATE";
  },
) {
  const bytes = await readValidatedImage(
    file,
    new Set<string>(allowedMediaTypes),
    MAX_MEDIA_BYTES,
  );
  const id = crypto.randomUUID();
  const date = new Date();
  const objectKey = `media/${date.getUTCFullYear()}/${String(
    date.getUTCMonth() + 1,
  ).padStart(2, "0")}/${id}.${extensionByType[file.type]}`;
  const originalName = cleanOriginalName(file.name || "image");

  await bucket.put(objectKey, bytes, {
    httpMetadata: {
      contentType: file.type,
      cacheControl:
        options.visibility === "PUBLIC"
          ? "public, max-age=31536000, immutable"
          : "private, no-store",
    },
    customMetadata: { originalName },
  });
  try {
    await database
      .prepare(
        `INSERT INTO media (
          id, object_key, original_name, content_type, byte_size, alt_text,
          visibility, uploaded_by, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        id,
        objectKey,
        originalName,
        file.type,
        file.size,
        options.altText ?? null,
        options.visibility,
        options.uploadedBy,
        new Date().toISOString(),
      )
      .run();
  } catch (error) {
    await bucket.delete(objectKey);
    throw error;
  }
  return {
    id,
    originalName,
    contentType: file.type,
    byteSize: file.size,
    altText: options.altText ?? null,
    visibility: options.visibility,
    url: `/api/media/${id}`,
  };
}

export async function stageSubmissionImages(
  database: D1Database,
  bucket: R2Bucket,
  files: readonly File[],
): Promise<string[]> {
  if (!files.length || files.length > MAX_SUBMISSION_FILES) {
    throw new ApiError(
      422,
      "INVALID_FILE_COUNT",
      `Upload between 1 and ${MAX_SUBMISSION_FILES} images at a time.`,
    );
  }
  const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
  if (totalBytes > MAX_SUBMISSION_TOTAL_BYTES) {
    throw new ApiError(
      413,
      "UPLOAD_TOO_LARGE",
      "The combined image upload must be smaller than 32 MB.",
    );
  }

  const staged: Array<{
    key: string;
    file: File;
    bytes: ArrayBuffer;
  }> = [];

  const nowInSeconds = Math.floor(Date.now() / 1_000);
  const expired = await database
    .prepare(
      `SELECT object_key AS objectKey FROM submission_uploads
       WHERE claimed_submission_id IS NULL AND expires_at <= ? LIMIT 20`,
    )
    .bind(nowInSeconds)
    .all<{ objectKey: string }>();
  if (expired.results.length) {
    const expiredKeys = expired.results.map((row) => row.objectKey);
    await bucket.delete(expiredKeys);
    const placeholders = expiredKeys.map(() => "?").join(", ");
    await database
      .prepare(`DELETE FROM submission_uploads WHERE object_key IN (${placeholders})`)
      .bind(...expiredKeys)
      .run();
  }

  for (const file of files) {
    const bytes = await readValidatedImage(
      file,
      SUBMISSION_MEDIA_TYPES,
      MAX_SUBMISSION_FILE_BYTES,
    );
    staged.push({
      key: `submissions/pending/${crypto.randomUUID()}.${extensionByType[file.type]}`,
      file,
      bytes,
    });
  }

  try {
    await Promise.all(
      staged.map(({ key, file, bytes }) =>
        bucket.put(key, bytes, {
          httpMetadata: {
            contentType: file.type,
            cacheControl: "private, no-store",
          },
          customMetadata: { originalName: cleanOriginalName(file.name || "image") },
        }),
      ),
    );
    const expiresAt = Math.floor(Date.now() / 1_000) + 24 * 60 * 60;
    await database.batch(
      staged.map(({ key, file }) =>
        database
          .prepare(
            `INSERT INTO submission_uploads (
              object_key, original_name, content_type, byte_size, expires_at
            ) VALUES (?, ?, ?, ?, ?)`,
          )
          .bind(
            key,
            cleanOriginalName(file.name || "image"),
            file.type,
            file.size,
            expiresAt,
          ),
      ),
    );
  } catch (error) {
    await Promise.all(staged.map(({ key }) => bucket.delete(key)));
    throw error;
  }
  return staged.map(({ key }) => key);
}

export async function findMedia(database: D1Database, id: string) {
  const row = await database
    .prepare(
      `SELECT id, object_key AS objectKey, original_name AS originalName,
        content_type AS contentType, byte_size AS byteSize, alt_text AS altText,
        visibility, uploaded_by AS uploadedBy
       FROM media WHERE id = ? AND deleted_at IS NULL`,
    )
    .bind(id)
    .first<{
      id: string;
      objectKey: string;
      originalName: string;
      contentType: string;
      byteSize: number;
      altText: string | null;
      visibility: "PUBLIC" | "PRIVATE";
      uploadedBy: string;
    }>();
  if (!row) throw new ApiError(404, "NOT_FOUND", "Media not found.");
  return row;
}

export async function deleteManagedMedia(
  database: D1Database,
  bucket: R2Bucket,
  id: string,
) {
  const media = await findMedia(database, id);
  const usage = await database
    .prepare(
      `SELECT
        EXISTS(SELECT 1 FROM property_media WHERE media_id = ?) +
        EXISTS(SELECT 1 FROM project_media WHERE media_id = ?) +
        EXISTS(SELECT 1 FROM posts WHERE featured_media_id = ? AND deleted_at IS NULL)
        AS referencesCount`,
    )
    .bind(id, id, id)
    .first<{ referencesCount: number }>();
  if ((usage?.referencesCount ?? 0) > 0) {
    throw new ApiError(
      409,
      "MEDIA_IN_USE",
      "This image is still in use. Remove it from the related content first.",
    );
  }
  const now = new Date().toISOString();
  await database
    .prepare("UPDATE media SET deleted_at = ? WHERE id = ?")
    .bind(now, id)
    .run();
  try {
    await bucket.delete(media.objectKey);
  } catch (error) {
    await database
      .prepare("UPDATE media SET deleted_at = NULL WHERE id = ?")
      .bind(id)
      .run();
    throw error;
  }
}
