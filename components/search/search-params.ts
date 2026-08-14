import type { PropertySearchParams } from "@/lib/search";

export type RawSearchParams = Record<
  string,
  string | string[] | undefined
>;

const supportedKeys: Array<keyof PropertySearchParams> = [
  "purpose",
  "location",
  "type",
  "minPrice",
  "maxPrice",
  "beds",
  "baths",
  "minArea",
  "maxArea",
  "areaUnit",
  "verified",
  "featured",
  "propertyId",
  "sort",
  "page",
];

export function normalizePropertySearchParams(
  rawParams: RawSearchParams,
): PropertySearchParams {
  const params: PropertySearchParams = {};

  supportedKeys.forEach((key) => {
    const value = rawParams[key];
    if (typeof value === "string" && value.trim()) params[key] = value;
    if (Array.isArray(value) && typeof value[0] === "string" && value[0].trim()) {
      params[key] = value[0];
    }
  });

  return params;
}
