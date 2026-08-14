import { z } from "zod";
import { emailSchema, honeypotSchema, optionalTrimmedString } from "./common";

export const newsletterSchema = z
  .object({
    email: emailSchema,
    name: optionalTrimmedString(100),
    consent: z.literal(true, {
      error: "Consent is required to subscribe.",
    }).default(true),
    website: honeypotSchema,
  })
  .strict();

export const newsletterUnsubscribeSchema = z
  .object({ email: emailSchema })
  .strict();

export type NewsletterInput = z.infer<typeof newsletterSchema>;
