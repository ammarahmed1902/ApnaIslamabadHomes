import type { Metadata } from "next";
import {
  BadgeCheck,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  CircleDollarSign,
  Compass,
  ExternalLink,
  Home,
  KeyRound,
  MapPin,
  Maximize2,
  ShieldCheck,
  Tag,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { FavoriteButton } from "@/components/property/favorite-button";
import { PropertyCard } from "@/components/property/property-card";
import { PropertyContactCard } from "@/components/property/property-contact-card";
import { PropertyGallery } from "@/components/property/property-gallery";
import { agents, properties } from "@/lib/data";
import {
  formatArea,
  formatDate,
  formatPropertyPrice,
  propertyTypeLabel,
} from "@/lib/format";
import { siteSettings } from "@/lib/site-settings";

type PropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return properties
    .filter((property) => property.status === "PUBLISHED")
    .map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = properties.find(
    (item) => item.slug === slug && item.status === "PUBLISHED",
  );

  if (!property) {
    return {
      title: "Property not found",
      robots: { index: false, follow: false },
    };
  }

  const description = `${property.shortDescription} ${formatPropertyPrice(
    property.price,
    property.purpose,
  )} · ${formatArea(property.area, property.areaUnit)}.`;
  const canonical = `${siteSettings.domain}/property/${property.slug}`;

  return {
    title: `${property.title} | ${property.sector}`,
    description,
    alternates: { canonical },
    openGraph: {
      title: property.title,
      description,
      url: canonical,
      type: "website",
      images: [{ url: property.image, alt: property.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: property.title,
      description,
      images: [property.image],
    },
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = properties.find(
    (item) => item.slug === slug && item.status === "PUBLISHED",
  );

  if (!property) notFound();

  const agent = agents.find((item) => item.slug === property.agentSlug);
  const gallery = [...new Set([property.image, ...property.gallery])];
  const listingPath = property.purpose === "SALE" ? "/buy" : "/rent";
  const listingLabel = property.purpose === "SALE" ? "Buy" : "Rent";
  const similarProperties = properties
    .filter(
      (item) =>
        item.id !== property.id &&
        item.status === "PUBLISHED" &&
        item.purpose === property.purpose &&
        (item.city === property.city || item.type === property.type),
    )
    .slice(0, 3);
  const mapHref = property.latitude && property.longitude
    ? `https://www.google.com/maps/search/?api=1&query=${property.latitude},${property.longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address)}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: property.title,
    description: property.shortDescription,
    image: gallery,
    sku: property.propertyId,
    url: `${siteSettings.domain}/property/${property.slug}`,
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: property.currency,
      availability: "https://schema.org/InStock",
      url: `${siteSettings.domain}/property/${property.slug}`,
    },
  };

  return (
    <div className="bg-[#F7F9FC] pb-28 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: listingLabel, href: listingPath },
            {
              label: property.city,
              href: `${listingPath}?location=${encodeURIComponent(property.city)}`,
            },
            {
              label: property.location,
              href: `${listingPath}?location=${encodeURIComponent(property.location)}`,
            },
            { label: property.title },
          ]}
        />
      </div>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Property photos">
        <PropertyGallery images={gallery} title={property.title} />
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <article>
            <header className="border-b border-[#E4E7EC] pb-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#001B50] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-white">
                  For {property.purpose === "SALE" ? "sale" : "rent"}
                </span>
                {property.featured ? (
                  <span className="rounded-full bg-[#FFF4D6] px-3 py-1.5 text-xs font-bold text-[#8A6116]">
                    Featured listing
                  </span>
                ) : null}
                {property.verified ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                    <BadgeCheck aria-hidden="true" className="size-3.5" />
                    Verified
                  </span>
                ) : null}
              </div>

              <div className="mt-5 flex items-start justify-between gap-5">
                <div>
                  <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-[-0.035em] text-[#001B50] sm:text-4xl lg:text-5xl">
                    {property.title}
                  </h1>
                  <p className="mt-3 flex items-center gap-2 text-base text-[#667085]">
                    <MapPin aria-hidden="true" className="size-5 shrink-0 text-[#0044A1]" />
                    {property.address}
                  </p>
                </div>
                <div className="shrink-0">
                  <FavoriteButton propertyId={property.id} propertyTitle={property.title} />
                </div>
              </div>

              <p className="mt-6 text-3xl font-extrabold tracking-tight text-[#0044A1] sm:text-4xl">
                {formatPropertyPrice(property.price, property.purpose)}
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {property.bedrooms !== undefined ? (
                  <div className="rounded-xl border border-[#E4E7EC] bg-white p-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#667085]">
                      <BedDouble aria-hidden="true" className="size-5 text-[#0044A1]" />
                      <span className="mt-3 block">Bedrooms</span>
                    </dt>
                    <dd className="mt-1 text-lg font-bold text-[#101828]">{property.bedrooms}</dd>
                  </div>
                ) : null}
                {property.bathrooms !== undefined ? (
                  <div className="rounded-xl border border-[#E4E7EC] bg-white p-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#667085]">
                      <Bath aria-hidden="true" className="size-5 text-[#0044A1]" />
                      <span className="mt-3 block">Bathrooms</span>
                    </dt>
                    <dd className="mt-1 text-lg font-bold text-[#101828]">{property.bathrooms}</dd>
                  </div>
                ) : null}
                <div className="rounded-xl border border-[#E4E7EC] bg-white p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#667085]">
                    <Maximize2 aria-hidden="true" className="size-5 text-[#0044A1]" />
                    <span className="mt-3 block">Area</span>
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-[#101828]">{formatArea(property.area, property.areaUnit)}</dd>
                </div>
                <div className="rounded-xl border border-[#E4E7EC] bg-white p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#667085]">
                    <Home aria-hidden="true" className="size-5 text-[#0044A1]" />
                    <span className="mt-3 block">Type</span>
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-[#101828]">{propertyTypeLabel(property.type)}</dd>
                </div>
              </dl>
            </header>

            <section className="border-b border-[#E4E7EC] py-9" aria-labelledby="overview-heading">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0044A1]">Overview</p>
              <h2 id="overview-heading" className="mt-2 text-3xl font-extrabold tracking-tight text-[#001B50]">
                A closer look at this property
              </h2>
              <p className="mt-5 text-base leading-8 text-[#475467]">{property.description}</p>
            </section>

            <section className="border-b border-[#E4E7EC] py-9" aria-labelledby="details-heading">
              <h2 id="details-heading" className="text-2xl font-extrabold tracking-tight text-[#001B50]">
                Property details
              </h2>
              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <DetailRow icon={<Tag aria-hidden="true" />} label="Property ID" value={property.propertyId} />
                <DetailRow icon={<KeyRound aria-hidden="true" />} label="Purpose" value={property.purpose === "SALE" ? "For sale" : "For rent"} />
                <DetailRow icon={<Home aria-hidden="true" />} label="Property type" value={propertyTypeLabel(property.type)} />
                <DetailRow icon={<CircleDollarSign aria-hidden="true" />} label="Price" value={formatPropertyPrice(property.price, property.purpose)} />
                <DetailRow icon={<Maximize2 aria-hidden="true" />} label="Area" value={formatArea(property.area, property.areaUnit)} />
                <DetailRow
                  icon={<Compass aria-hidden="true" />}
                  label="Furnishing"
                  value={titleCase(property.furnishingStatus)}
                />
                {property.yearBuilt ? (
                  <DetailRow icon={<CalendarDays aria-hidden="true" />} label="Year built" value={String(property.yearBuilt)} />
                ) : null}
                <DetailRow icon={<ShieldCheck aria-hidden="true" />} label="Listing status" value="Available" />
              </dl>
              <p className="mt-6 text-sm text-[#667085]">Published {formatDate(property.publishedAt)}</p>
            </section>

            {property.features.length > 0 ? (
              <section className="border-b border-[#E4E7EC] py-9" aria-labelledby="features-heading">
                <h2 id="features-heading" className="text-2xl font-extrabold tracking-tight text-[#001B50]">Features</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {property.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 rounded-xl border border-[#E4E7EC] bg-white px-4 py-3.5 text-sm font-semibold text-[#344054]">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#EAF2FF] text-[#0044A1]">
                        <Check aria-hidden="true" className="size-4" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {property.amenities.length > 0 ? (
              <section className="border-b border-[#E4E7EC] py-9" aria-labelledby="amenities-heading">
                <h2 id="amenities-heading" className="text-2xl font-extrabold tracking-tight text-[#001B50]">Amenities</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {property.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-center gap-3 rounded-xl bg-[#EAF2FF] px-4 py-3.5 text-sm font-semibold text-[#001B50]">
                      <BadgeCheck aria-hidden="true" className="size-5 shrink-0 text-[#0044A1]" />
                      {amenity}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="py-9" aria-labelledby="location-heading">
              <h2 id="location-heading" className="text-2xl font-extrabold tracking-tight text-[#001B50]">Location</h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#D7E2F2] bg-[#EAF2FF] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <div>
                    <MapPin aria-hidden="true" className="size-7 text-[#0044A1]" />
                    <p className="mt-4 text-xl font-bold text-[#001B50]">{property.address}</p>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[#475467]">
                      Exact directions and viewing arrangements are shared by the property advisor after confirmation.
                    </p>
                  </div>
                  <a
                    href={mapHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-[#0044A1] shadow-sm transition hover:bg-[#0044A1] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
                  >
                    Open map
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                </div>
              </div>
            </section>
          </article>

          <div>
            <PropertyContactCard property={property} agent={agent} />
          </div>
        </div>
      </div>

      {similarProperties.length > 0 ? (
        <section className="border-t border-[#E4E7EC] bg-white py-14 sm:py-16" aria-labelledby="similar-properties-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0044A1]">Keep exploring</p>
                <h2 id="similar-properties-heading" className="mt-2 text-3xl font-extrabold tracking-tight text-[#001B50]">Similar properties</h2>
              </div>
              <Link href={listingPath} className="font-bold text-[#0044A1] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044A1]">
                View all {listingLabel.toLowerCase()} listings
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarProperties.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactElement<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-[#E4E7EC] pb-4">
      <dt className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#667085]">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#EAF2FF] text-[#0044A1] [&>svg]:size-5">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="ml-auto text-right font-bold text-[#101828]">{value}</dd>
    </div>
  );
}

function titleCase(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
