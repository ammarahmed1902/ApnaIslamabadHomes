import { z } from "zod";
import { inquiryStatuses } from "@/db/schema";
import {
  emailSchema,
  honeypotSchema,
  recordIdSchema,
  optionalTrimmedString,
  phoneSchema,
} from "./common";

export const inquirySchema = z
  .object({
    propertyId: recordIdSchema.optional(),
    projectId: recordIdSchema.optional(),
    agentId: recordIdSchema.optional(),
    name: z.string().trim().min(2).max(100),
    phone: phoneSchema,
    email: z.preprocess(
      (value) => (value === "" ? undefined : value),
      emailSchema.optional(),
    ),
    message: z.string().trim().min(10).max(2_000),
    source: z.string().trim().min(2).max(40).default("WEBSITE"),
    website: honeypotSchema,
  })
  .strict();

export const inquiryUpdateSchema = z
  .object({
    status: z.enum(inquiryStatuses).optional(),
    adminNote: optionalTrimmedString(2_000),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided.",
  });

export type InquiryInput = z.infer<typeof inquirySchema>;
export type InquiryUpdateInput = z.infer<typeof inquiryUpdateSchema>;
