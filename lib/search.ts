import { properties } from "./data";
import type {
  AreaUnit,
  Property,
  PropertyPurpose,
  PropertyType,
} from "./domain";

export type PropertySearchParams = {
  purpose?: string;
  location?: string;
  type?: string;
  minPrice?: string;
  maxPrice?: string;
  beds?: string;
  baths?: string;
  minArea?: string;
  maxArea?: string;
  areaUnit?: string;
  verified?: string;
  featured?: string;
  propertyId?: string;
  sort?: string;
  page?: string;
};

export const PAGE_SIZE = 6;

export function searchProperties(
  params: PropertySearchParams,
  forcedPurpose?: PropertyPurpose,
): { items: Property[]; total: number; page: number; pages: number } {
  const location = params.location?.trim().toLowerCase();
  const propertyId = params.propertyId?.trim().toLowerCase();
  const type = params.type as PropertyType | undefined;
  const minPrice = numberOrUndefined(params.minPrice);
  const maxPrice = numberOrUndefined(params.maxPrice);
  const beds = numberOrUndefined(params.beds);
  const baths = numberOrUndefined(params.baths);
  const minArea = numberOrUndefined(params.minArea);
  const maxArea = numberOrUndefined(params.maxArea);
  const areaUnit = params.areaUnit as AreaUnit | undefined;

  const filtered = properties
    .filter((property) => property.status === "PUBLISHED")
    .filter((property) =>
      forcedPurpose
        ? property.purpose === forcedPurpose
        : !params.purpose || property.purpose === params.purpose,
    )
    .filter(
      (property) =>
        !location ||
        `${property.location} ${property.sector} ${property.city}`
          .toLowerCase()
          .includes(location),
    )
    .filter((property) => !type || property.type === type)
    .filter((property) => minPrice === undefined || property.price >= minPrice)
    .filter((property) => maxPrice === undefined || property.price <= maxPrice)
    .filter((property) => beds === undefined || (property.bedrooms ?? 0) >= beds)
    .filter(
      (property) => baths === undefined || (property.bathrooms ?? 0) >= baths,
    )
    .filter((property) => !areaUnit || property.areaUnit === areaUnit)
    .filter(
      (property) =>
        !areaUnit || minArea === undefined || property.area >= minArea,
    )
    .filter(
      (property) =>
        !areaUnit || maxArea === undefined || property.area <= maxArea,
    )
    .filter((property) => params.verified !== "true" || property.verified)
    .filter((property) => params.featured !== "true" || property.featured)
    .filter(
      (property) =>
        !propertyId || property.propertyId.toLowerCase().includes(propertyId),
    );

  const sorted = [...filtered].sort((a, b) => {
    if (params.sort === "price-asc") return a.price - b.price;
    if (params.sort === "price-desc") return b.price - a.price;
    if (params.sort === "oldest") {
      return a.publishedAt.localeCompare(b.publishedAt);
    }
    if (params.sort === "featured") {
      return Number(b.featured) - Number(a.featured);
    }
    return b.publishedAt.localeCompare(a.publishedAt);
  });

  const pages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const requestedPage = integerOrUndefined(params.page) ?? 1;
  const page = Math.min(Math.max(requestedPage, 1), pages);
  const start = (page - 1) * PAGE_SIZE;

  return {
    items: sorted.slice(start, start + PAGE_SIZE),
    total: sorted.length,
    page,
    pages,
  };
}

function integerOrUndefined(value?: string): number | undefined {
  const parsed = numberOrUndefined(value);
  return parsed === undefined ? undefined : Math.trunc(parsed);
}

function numberOrUndefined(value?: string): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
