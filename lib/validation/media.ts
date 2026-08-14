import { z } from "zod";

export const allowedMediaTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const MAX_MEDIA_BYTES = 10 * 1024 * 1024;

export const mediaMetadataSchema = z
  .object({
    altText: z.string().trim().max(300).optional(),
    visibility: z.enum(["PUBLIC", "PRIVATE"]).default("PUBLIC"),
  })
  .strict();
