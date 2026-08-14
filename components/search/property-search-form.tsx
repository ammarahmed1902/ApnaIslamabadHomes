import { Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";

import type { AreaUnit, PropertyPurpose, PropertyType } from "@/lib/domain";
import type { PropertySearchParams } from "@/lib/search";
import { propertyTypeLabel } from "@/lib/format";

const PROPERTY_TYPES: PropertyType[] = [
  "HOUSE",
  "APARTMENT",
  "FLAT",
  "PLOT",
  "COMMERCIAL",
  "OFFICE",
  "SHOP",
  "FARMHOUSE",
  "PENTHOUSE",
  "VILLA",
  "WAREHOUSE",
  "OTHER",
];

const AREA_UNITS: Array<{ label: string; value: AreaUnit }> = [
  { label: "Marla", value: "MARLA" },
  { label: "Kanal", value: "KANAL" },
  { label: "Square feet", value: "SQUARE_FEET" },
  { label: "Square yards", value: "SQUARE_YARDS" },
  { label: "Square metres", value: "SQUARE_METERS" },
];

type PropertySearchFormProps = {
  action?: string;
  forcedPurpose?: PropertyPurpose;
  params?: PropertySearchParams;
  submitLabel?: string;
  variant?: "compact" | "advanced";
};

const fieldClass =
  "h-12 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#101828] outline-none transition placeholder:text-[#98A2B3] hover:border-[#98A2B3] focus:border-[#0044A1] focus:ring-2 focus:ring-[#0044A1]/15";

export function PropertySearchForm({
  action = "/properties",
  forcedPurpose,
  params = {},
  submitLabel = "Search properties",
  variant = "compact",
}: PropertySearchFormProps) {
  const advanced = variant === "advanced";

  return (
    <form action={action} method="get" className="w-full" role="search">
      {params.sort ? <input type="hidden" name="sort" value={params.sort} /> : null}
      <div
        className={
          advanced
            ? "space-y-5"
            : "grid gap-3 rounded-2xl border border-white/50 bg-white p-3 shadow-[0_24px_70px_rgba(0,27,80,0.18)] sm:grid-cols-2 lg:grid-cols-[0.8fr_1.5fr_1fr_1fr_auto] lg:items-end"
        }
      >
        {!forcedPurpose ? (
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
              Looking to
            </span>
            <select name="purpose" defaultValue={params.purpose ?? ""} className={fieldClass}>
              <option value="">Buy or rent</option>
              <option value="SALE">Buy</option>
              <option value="RENT">Rent</option>
            </select>
          </label>
        ) : null}

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
            Location
          </span>
          <input
            type="search"
            name="location"
            defaultValue={params.location ?? ""}
            placeholder="Sector, area or city"
            autoComplete="off"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
            Property type
          </span>
          <select name="type" defaultValue={params.type ?? ""} className={fieldClass}>
            <option value="">Any type</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {propertyTypeLabel(type)}
              </option>
            ))}
          </select>
        </label>

        {advanced ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Minimum price
                </span>
                <input
                  type="number"
                  name="minPrice"
                  defaultValue={params.minPrice ?? ""}
                  min="0"
                  step="1"
                  inputMode="numeric"
                  placeholder="PKR"
                  className={fieldClass}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Maximum price
                </span>
                <input
                  type="number"
                  name="maxPrice"
                  defaultValue={params.maxPrice ?? ""}
                  min="0"
                  step="1"
                  inputMode="numeric"
                  placeholder="PKR"
                  className={fieldClass}
                />
              </label>
            </div>

            <div className="space-y-3">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Area unit
                </span>
                <select
                  name="areaUnit"
                  defaultValue={params.areaUnit ?? ""}
                  className={fieldClass}
                >
                  <option value="">Any area</option>
                  {AREA_UNITS.map((unit) => (
                    <option key={unit.value} value={unit.value}>
                      {unit.label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                    Minimum area
                  </span>
                  <input
                    type="number"
                    name="minArea"
                    defaultValue={params.minArea ?? ""}
                    min="0"
                    step="0.1"
                    inputMode="decimal"
                    className={fieldClass}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                    Maximum area
                  </span>
                  <input
                    type="number"
                    name="maxArea"
                    defaultValue={params.maxArea ?? ""}
                    min="0"
                    step="0.1"
                    inputMode="decimal"
                    className={fieldClass}
                  />
                </label>
              </div>
              <p className="text-xs leading-5 text-[#667085]">
                Select an area unit before entering a minimum or maximum.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Bedrooms
                </span>
                <select name="beds" defaultValue={params.beds ?? ""} className={fieldClass}>
                  <option value="">Any</option>
                  {[1, 2, 3, 4, 5].map((count) => (
                    <option key={count} value={count}>
                      {count}{count === 5 ? "+" : " or more"}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Bathrooms
                </span>
                <select name="baths" defaultValue={params.baths ?? ""} className={fieldClass}>
                  <option value="">Any</option>
                  {[1, 2, 3, 4, 5].map((count) => (
                    <option key={count} value={count}>
                      {count}{count === 5 ? "+" : " or more"}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                Property ID
              </span>
              <input
                type="search"
                name="propertyId"
                defaultValue={params.propertyId ?? ""}
                placeholder="e.g. AIH-ISB-1042"
                autoComplete="off"
                className={fieldClass}
              />
            </label>

            <div className="space-y-3 rounded-xl border border-[#E4E7EC] bg-[#F7F9FC] p-4">
              <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#344054]">
                <input
                  type="checkbox"
                  name="verified"
                  value="true"
                  defaultChecked={params.verified === "true"}
                  className="size-4 rounded border-[#98A2B3] accent-[#0044A1]"
                />
                Verified listings only
              </label>
              <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#344054]">
                <input
                  type="checkbox"
                  name="featured"
                  value="true"
                  defaultChecked={params.featured === "true"}
                  className="size-4 rounded border-[#98A2B3] accent-[#0044A1]"
                />
                Featured listings only
              </label>
            </div>
          </>
        ) : (
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
              Maximum price
            </span>
            <input
              type="number"
              name="maxPrice"
              defaultValue={params.maxPrice ?? ""}
              min="0"
              step="1"
              inputMode="numeric"
              placeholder="Any budget"
              className={fieldClass}
            />
          </label>
        )}

        <div className={advanced ? "flex flex-col gap-2 pt-1" : "sm:col-span-2 lg:col-span-1"}>
          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#003780] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
          >
            <Search aria-hidden="true" className="size-4" />
            {submitLabel}
          </button>
          {advanced ? (
            <Link
              href={action}
              className="inline-flex h-11 items-center justify-center rounded-lg text-sm font-semibold text-[#475467] transition hover:bg-[#EAF2FF] hover:text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
            >
              Clear all filters
            </Link>
          ) : null}
        </div>
      </div>
    </form>
  );
}

export function MobileFilterSummary() {
  return (
    <span className="flex items-center justify-between gap-4 rounded-xl border border-[#D0D5DD] bg-white px-4 py-3 font-bold text-[#001B50]">
      <span className="inline-flex items-center gap-2">
        <SlidersHorizontal aria-hidden="true" className="size-4" />
        Filter properties
      </span>
      <span className="text-sm font-medium text-[#667085]">
        <span className="group-open:hidden">Open</span>
        <span className="hidden group-open:inline">Close</span>
      </span>
    </span>
  );
}
