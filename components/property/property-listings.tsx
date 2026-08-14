import { Building2, SearchX } from "lucide-react";
import Link from "next/link";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Pagination } from "@/components/ui/pagination";
import {
  MobileFilterSummary,
  PropertySearchForm,
} from "@/components/search/property-search-form";
import { PropertySortForm } from "@/components/search/property-sort-form";
import type { PropertyPurpose } from "@/lib/domain";
import type { PropertySearchParams } from "@/lib/search";
import { searchProperties } from "@/lib/search";

import { PropertyCard } from "./property-card";

type PropertyListingsProps = {
  basePath: string;
  description: string;
  eyebrow: string;
  forcedPurpose?: PropertyPurpose;
  params: PropertySearchParams;
  title: string;
};

export function PropertyListings({
  basePath,
  description,
  eyebrow,
  forcedPurpose,
  params,
  title,
}: PropertyListingsProps) {
  const result = searchProperties(params, forcedPurpose);
  const minimumPrice = finiteNumber(params.minPrice);
  const maximumPrice = finiteNumber(params.maxPrice);
  const minimumArea = finiteNumber(params.minArea);
  const maximumArea = finiteNumber(params.maxArea);
  const invalidPriceRange =
    minimumPrice !== undefined &&
    maximumPrice !== undefined &&
    minimumPrice > maximumPrice;
  const invalidAreaRange =
    Boolean(params.areaUnit) &&
    minimumArea !== undefined &&
    maximumArea !== undefined &&
    minimumArea > maximumArea;

  return (
    <div className="min-h-screen bg-[#F7F9FC] pb-20">
      <section className="border-b border-[#D7E2F2] bg-[#EAF2FF]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: title },
            ]}
          />
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-[#0044A1]">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-[-0.035em] text-[#001B50] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#475467] sm:text-lg">
            {description}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <details className="group mb-6 lg:hidden">
          <summary className="list-none cursor-pointer marker:content-none">
            <MobileFilterSummary />
          </summary>
          <div className="mt-3 rounded-2xl border border-[#E4E7EC] bg-white p-5 shadow-sm">
            <PropertySearchForm
              action={basePath}
              forcedPurpose={forcedPurpose}
              params={params}
              submitLabel="Apply filters"
              variant="advanced"
            />
          </div>
        </details>

        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="hidden lg:block" aria-label="Property filters">
            <div className="sticky top-24 rounded-2xl border border-[#E4E7EC] bg-white p-5 shadow-[0_10px_30px_rgba(0,27,80,0.05)]">
              <div className="mb-5 flex items-center gap-2 text-[#001B50]">
                <Building2 aria-hidden="true" className="size-5 text-[#0044A1]" />
                <h2 className="text-lg font-bold">Refine your search</h2>
              </div>
              <PropertySearchForm
                action={basePath}
                forcedPurpose={forcedPurpose}
                params={params}
                submitLabel="Apply filters"
                variant="advanced"
              />
            </div>
          </aside>

          <section aria-labelledby="results-heading">
            {invalidPriceRange || invalidAreaRange ? (
              <div
                className="mb-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900"
                role="alert"
              >
                {invalidPriceRange
                  ? "Minimum price cannot be greater than maximum price."
                  : "Minimum area cannot be greater than maximum area."}
              </div>
            ) : null}
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E4E7EC] pb-5 sm:flex-row sm:items-end">
              <div>
                <h2 id="results-heading" className="text-2xl font-extrabold tracking-tight text-[#101828]">
                  {result.total === 0
                    ? "No properties found"
                    : `${result.total} ${result.total === 1 ? "property" : "properties"}`}
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  {result.total > 0
                    ? `Showing page ${result.page} of ${result.pages}`
                    : "Try widening your location, price, or property-type filters."}
                </p>
              </div>
              {result.total > 0 ? (
                <PropertySortForm action={basePath} params={params} />
              ) : null}
            </div>

            {result.items.length > 0 ? (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {result.items.map((property, index) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      priority={index < 3}
                    />
                  ))}
                </div>
                <Pagination
                  basePath={basePath}
                  currentPage={result.page}
                  params={params}
                  totalPages={result.pages}
                />
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#B7C7DE] bg-white px-6 py-16 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#EAF2FF] text-[#0044A1]">
                  <SearchX aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#101828]">No exact matches yet</h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#667085]">
                  Clear the current filters to browse every published listing, or tell our team what you need.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href={basePath}
                    className="rounded-lg bg-[#0044A1] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#003780] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
                  >
                    Clear filters
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-lg border border-[#D0D5DD] bg-white px-5 py-3 text-sm font-bold text-[#001B50] transition hover:border-[#0044A1] hover:text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
                  >
                    Request a property
                  </Link>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function finiteNumber(value?: string): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function PropertyListingsSkeleton() {
  return (
    <div className="min-h-screen bg-[#F7F9FC] pb-20" aria-busy="true" aria-label="Loading properties">
      <div className="h-64 animate-pulse bg-[#EAF2FF]" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <div className="hidden h-[560px] animate-pulse rounded-2xl bg-white lg:block" />
        <div>
          <div className="mb-6 h-14 animate-pulse rounded-xl bg-white" />
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white">
                <div className="aspect-[4/3] animate-pulse bg-[#EAF2FF]" />
                <div className="space-y-4 p-5">
                  <div className="h-5 w-2/5 animate-pulse rounded bg-[#E4E7EC]" />
                  <div className="h-6 w-4/5 animate-pulse rounded bg-[#E4E7EC]" />
                  <div className="h-4 w-3/5 animate-pulse rounded bg-[#E4E7EC]" />
                  <div className="h-10 animate-pulse rounded bg-[#F2F4F7]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
