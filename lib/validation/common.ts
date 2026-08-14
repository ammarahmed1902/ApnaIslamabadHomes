import { z } from "zod";

export const idSchema = z.string().uuid("A valid identifier is required.");

export const recordIdSchema = z
  .string()
  .trim()
  .min(1)
  .max(128)
  .regex(/^[A-Za-z0-9_-]+$/, "A valid identifier is required.");

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address.")
  .max(254);

export const phoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number.")
  .max(24, "Phone number is too long.")
  .regex(/^[+()\d\s-]+$/, "Enter a valid phone number.");

export const honeypotSchema = z.string().max(0).optional();

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export function optionalTrimmedString(maxLength: number) {
  return z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === "" ? undefined : value,
    z.string().trim().max(maxLength).optional(),
  );
}

export function nullableId() {
  return z.preprocess(
    (value) => (value === "" || value === undefined ? null : value),
    idSchema.nullable(),
  );
}
