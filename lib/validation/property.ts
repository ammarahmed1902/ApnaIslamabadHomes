import { z } from "zod";
import {
  areaUnits,
  propertyPurposes,
  propertyStatuses,
  propertyTypes,
} from "@/db/schema";
import { idSchema, nullableId, optionalTrimmedString } from "./common";

const propertyFields = {
  propertyCode: optionalTrimmedString(32),
  title: z.string().trim().min(8).max(180),
  slug: z
    .string()
    .trim()
    .min(4)
    .max(190)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase URL slug."),
  shortDescription: optionalTrimmedString(320),
  description: z.string().trim().min(30).max(30_000),
  purpose: z.enum(propertyPurposes),
  propertyType: z.enum(propertyTypes),
  status: z.enum(propertyStatuses).default("DRAFT"),
  price: z.number().int().positive().max(100_000_000_000),
  currency: z.string().trim().length(3).toUpperCase().default("PKR"),
  bedrooms: z.number().int().min(0).max(100).nullable().optional(),
  bathrooms: z.number().int().min(0).max(100).nullable().optional(),
  area: z.number().positive().max(10_000_000),
  areaUnit: z.enum(areaUnits),
  city: z.string().trim().min(2).max(80).default("Islamabad"),
  sector: optionalTrimmedString(80),
  location: z.string().trim().min(2).max(160),
  address: optionalTrimmedString(300),
  latitude: z.number().min(-90).max(90).nullable().optional(),
  longitude: z.number().min(-180).max(180).nullable().optional(),
  featured: z.boolean().default(false),
  verified: z.boolean().default(false),
  premium: z.boolean().default(false),
  furnishingStatus: optionalTrimmedString(40),
  yearBuilt: z.number().int().min(1800).max(2200).nullable().optional(),
  agentId: nullableId(),
  projectId: nullableId(),
  seoTitle: optionalTrimmedString(70),
  seoDescription: optionalTrimmedString(180),
  features: z.array(z.string().trim().min(1).max(80)).max(60).default([]),
  amenities: z.array(z.string().trim().min(1).max(80)).max(60).default([]),
  mediaIds: z.array(idSchema).max(40).default([]),
};

export const propertyCreateSchema = z.object(propertyFields).strict();

export const propertyPatchSchema = z
  .object(propertyFields)
  .partial()
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided.",
  });

export const adminPropertyListQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).max(10_000).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(20),
    search: optionalTrimmedString(120),
    status: z.enum(propertyStatuses).optional(),
    purpose: z.enum(propertyPurposes).optional(),
    propertyType: z.enum(propertyTypes).optional(),
    sort: z
      .enum(["NEWEST", "OLDEST", "PRICE_ASC", "PRICE_DESC"])
      .default("NEWEST"),
  })
  .strict();

export type PropertyCreateInput = z.infer<typeof propertyCreateSchema>;
export type PropertyPatchInput = z.infer<typeof propertyPatchSchema>;
export type AdminPropertyListQuery = z.infer<typeof adminPropertyListQuerySchema>;
