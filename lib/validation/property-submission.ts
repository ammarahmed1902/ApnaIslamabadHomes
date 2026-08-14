import { z } from "zod";
import { areaUnits, propertyPurposes, propertyTypes } from "@/db/schema";
import {
  emailSchema,
  honeypotSchema,
  optionalTrimmedString,
  phoneSchema,
} from "./common";

function upperSnakeCase(value: unknown) {
  return typeof value === "string"
    ? value.trim().toUpperCase().replace(/[\s-]+/g, "_")
    : value;
}

const purposeSchema = z.preprocess(upperSnakeCase, z.enum(propertyPurposes));
const typeSchema = z.preprocess(upperSnakeCase, z.enum(propertyTypes));
const areaUnitSchema = z.preprocess(upperSnakeCase, z.enum(areaUnits));

const rawPropertySubmissionSchema = z
  .object({
    purpose: purposeSchema,
    propertyType: typeSchema.optional(),
    type: typeSchema.optional(),
    title: z.string().trim().min(8).max(160),
    description: z.string().trim().min(30).max(10_000),
    price: z.number().int().positive().max(100_000_000_000),
    bedrooms: z.number().int().min(0).max(100).optional(),
    bathrooms: z.number().int().min(0).max(100).optional(),
    area: z.number().positive().max(10_000_000),
    areaUnit: areaUnitSchema,
    city: z.string().trim().min(2).max(80).default("Islamabad"),
    sector: optionalTrimmedString(80),
    location: z.string().trim().min(2).max(160),
    address: optionalTrimmedString(300),
    contactName: z.string().trim().min(2).max(100).optional(),
    name: z.string().trim().min(2).max(100).optional(),
    contactPhone: phoneSchema.optional(),
    phone: phoneSchema.optional(),
    contactEmail: emailSchema.optional(),
    email: emailSchema.optional(),
    consent: z.literal(true, {
      error: "Please confirm that the property details are accurate.",
    }),
    imageKeys: z
      .array(
        z
          .string()
          .min(20)
          .max(240)
          .regex(/^submissions\/pending\/[a-f0-9-]+\.(?:jpe?g|png|webp)$/),
      )
      .max(8)
      .default([]),
    website: honeypotSchema,
  })
  .strict()
  .superRefine((value, context) => {
    if (!value.propertyType && !value.type) {
      context.addIssue({
        code: "custom",
        path: ["type"],
        message: "Property type is required.",
      });
    }
    if (!value.contactName && !value.name) {
      context.addIssue({
        code: "custom",
        path: ["name"],
        message: "Contact name is required.",
      });
    }
    if (!value.contactPhone && !value.phone) {
      context.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Contact phone is required.",
      });
    }
  });

export const propertySubmissionSchema = rawPropertySubmissionSchema.transform(
  (value) => ({
    purpose: value.purpose,
    propertyType: value.propertyType ?? value.type!,
    title: value.title,
    description: value.description,
    price: value.price,
    bedrooms: value.bedrooms,
    bathrooms: value.bathrooms,
    area: value.area,
    areaUnit: value.areaUnit,
    city: value.city,
    sector: value.sector,
    location: value.location,
    address: value.address,
    contactName: value.contactName ?? value.name!,
    contactPhone: value.contactPhone ?? value.phone!,
    contactEmail: value.contactEmail ?? value.email,
    imageKeys: value.imageKeys,
  }),
);

export const propertySubmissionReviewSchema = z
  .object({
    status: z.enum(["APPROVED", "REJECTED", "CONVERTED"]),
    reviewNote: optionalTrimmedString(2_000),
  })
  .strict();

export type PropertySubmissionInput = z.infer<typeof propertySubmissionSchema>;
