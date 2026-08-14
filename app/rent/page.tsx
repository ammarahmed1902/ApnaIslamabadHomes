import type { Metadata } from "next";

import { PropertyListings } from "@/components/property/property-listings";
import {
  normalizePropertySearchParams,
  type RawSearchParams,
} from "@/components/search/search-params";

export const metadata: Metadata = {
  title: "Property for Rent in Islamabad",
  description:
    "Find verified houses, apartments, and commercial spaces for rent across Islamabad and Rawalpindi.",
  alternates: { canonical: "/rent" },
};

export default async function RentPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = normalizePropertySearchParams(await searchParams);
  delete params.purpose;

  return (
    <PropertyListings
      basePath="/rent"
      eyebrow="Move with confidence"
      forcedPurpose="RENT"
      params={params}
      title="Property for rent in Islamabad"
      description="Find well-presented rental homes, apartments, and workplaces with practical information, verified listings, and responsive local support."
    />
  );
}

