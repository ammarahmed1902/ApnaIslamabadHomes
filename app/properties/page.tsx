import type { Metadata } from "next";

import { PropertyListings } from "@/components/property/property-listings";
import {
  normalizePropertySearchParams,
  type RawSearchParams,
} from "@/components/search/search-params";

export const metadata: Metadata = {
  title: "Browse Islamabad Properties",
  description:
    "Search verified property for sale and rent across Islamabad and Rawalpindi with detailed, shareable filters.",
  alternates: { canonical: "/properties" },
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = normalizePropertySearchParams(await searchParams);

  return (
    <PropertyListings
      basePath="/properties"
      eyebrow="Browse every listing"
      params={params}
      title="Property in Islamabad and Rawalpindi"
      description="Search all published listings by purpose, location, property type, budget, and essential features. Every filtered URL can be saved or shared."
    />
  );
}

