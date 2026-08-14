import type { Metadata } from "next";

import { PropertyListings } from "@/components/property/property-listings";
import {
  normalizePropertySearchParams,
  type RawSearchParams,
} from "@/components/search/search-params";

export const metadata: Metadata = {
  title: "Property for Sale in Islamabad",
  description:
    "Browse verified houses, apartments, plots, and commercial property for sale across Islamabad and Rawalpindi.",
  alternates: { canonical: "/buy" },
};

export default async function BuyPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = normalizePropertySearchParams(await searchParams);
  delete params.purpose;

  return (
    <PropertyListings
      basePath="/buy"
      eyebrow="Homes and investments"
      forcedPurpose="SALE"
      params={params}
      title="Property for sale in Islamabad"
      description="Explore a considered collection of verified homes, plots, apartments, and commercial opportunities with clear details and local guidance."
    />
  );
}

