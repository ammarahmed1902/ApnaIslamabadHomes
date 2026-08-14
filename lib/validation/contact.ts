import { z } from "zod";
import {
  emailSchema,
  honeypotSchema,
  recordIdSchema,
  optionalTrimmedString,
  phoneSchema,
} from "./common";

export const contactSchema = z
  .object({
    propertyId: recordIdSchema.optional(),
    name: z.string().trim().min(2).max(100),
    email: emailSchema,
    phone: z.preprocess(
      (value) => (value === "" ? undefined : value),
      phoneSchema.optional(),
    ),
    subject: z.string().trim().min(3).max(150),
    message: z.string().trim().min(10).max(4_000),
    consent: z.literal(true).optional(),
    website: honeypotSchema,
  })
  .strict();

export const contactUpdateSchema = z
  .object({
    status: z.enum(["NEW", "IN_PROGRESS", "RESOLVED", "SPAM"]),
    note: optionalTrimmedString(2_000),
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;
