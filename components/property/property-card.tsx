import {
  BadgeCheck,
  Bath,
  BedDouble,
  MapPin,
  Maximize2,
} from "lucide-react";
import Link from "next/link";

import type { Property } from "@/lib/domain";
import {
  formatArea,
  formatPropertyPrice,
  propertyTypeLabel,
} from "@/lib/format";

import { FavoriteButton } from "./favorite-button";
import { PropertyImage } from "./property-image";

type PropertyCardProps = {
  property: Property;
  priority?: boolean;
};

export function PropertyCard({ property, priority = false }: PropertyCardProps) {
  const href = `/property/${property.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-[0_10px_30px_rgba(0,27,80,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#BFD3F2] hover:shadow-[0_18px_45px_rgba(0,27,80,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EAF2FF]">
        <Link
          href={href}
          aria-label={`View ${property.title} in ${property.location}`}
          className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
        >
          <PropertyImage
            src={property.image}
            alt={`${property.title} in ${property.location}`}
            priority={priority}
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 bg-gradient-to-b from-[#001B50]/45 to-transparent p-4">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#001B50] px-3 py-1 text-xs font-semibold tracking-wide text-white">
              For {property.purpose === "SALE" ? "sale" : "rent"}
            </span>
            {property.featured ? (
              <span className="rounded-full bg-[#CA9C3A] px-3 py-1 text-xs font-semibold tracking-wide text-[#001B50]">
                Featured
              </span>
            ) : null}
          </div>
          <div className="pointer-events-auto">
            <FavoriteButton
              propertyId={property.id}
              propertyTitle={property.title}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <p className="text-lg font-bold tracking-tight text-[#0044A1]">
            {formatPropertyPrice(property.price, property.purpose)}
          </p>
          {property.verified ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              Verified
            </span>
          ) : null}
        </div>

        <h2 className="text-xl font-bold leading-snug tracking-tight text-[#101828]">
          <Link
            href={href}
            className="rounded-sm transition hover:text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
          >
            {property.title}
          </Link>
        </h2>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-[#667085]">
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-[#0044A1]" />
          <span>{property.sector}, {property.city}</span>
        </p>

        <dl className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-y border-[#E4E7EC] py-3 text-sm text-[#475467]">
          {property.bedrooms !== undefined ? (
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">Bedrooms</dt>
              <dd className="flex items-center gap-1.5">
                <BedDouble aria-hidden="true" className="size-4 text-[#0044A1]" />
                {property.bedrooms} {property.bedrooms === 1 ? "bed" : "beds"}
              </dd>
            </div>
          ) : null}
          {property.bathrooms !== undefined ? (
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">Bathrooms</dt>
              <dd className="flex items-center gap-1.5">
                <Bath aria-hidden="true" className="size-4 text-[#0044A1]" />
                {property.bathrooms} {property.bathrooms === 1 ? "bath" : "baths"}
              </dd>
            </div>
          ) : null}
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Area</dt>
            <dd className="flex items-center gap-1.5">
              <Maximize2 aria-hidden="true" className="size-4 text-[#0044A1]" />
              {formatArea(property.area, property.areaUnit)}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#667085]">
            {propertyTypeLabel(property.type)} · {property.propertyId}
          </p>
          <Link
            href={href}
            className="shrink-0 rounded-lg bg-[#EAF2FF] px-3.5 py-2 text-sm font-bold text-[#0044A1] transition hover:bg-[#0044A1] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
          >
            View property
          </Link>
        </div>
      </div>
    </article>
  );
}
