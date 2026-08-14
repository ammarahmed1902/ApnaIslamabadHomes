import { z } from "zod";
import { emailSchema, honeypotSchema, optionalTrimmedString } from "./common";

export const newsletterSchema = z
  .object({
    email: emailSchema,
    name: optionalTrimmedString(100),
    consent: z.literal(true, {
      error: "Consent is required to subscribe.",
    }),
    website: honeypotSchema,
  })
  .strict();

export type NewsletterInput = z.infer<typeof newsletterSchema>;
