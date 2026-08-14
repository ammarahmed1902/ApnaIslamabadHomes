import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Car, CheckCircle2, FileCheck2, MapPin } from "lucide-react";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { PropertyCard } from "@/components/property/property-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { locations, projects, properties, propertyTypes } from "@/lib/data";
import { propertyTypeLabel } from "@/lib/format";
import { siteSettings } from "@/lib/site-settings";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

interface LocationEditorial {
  character: string;
  access: string;
  dueDiligence: string;
  suitedTo: string;
}

const locationEditorial: Record<string, LocationEditorial> = {
  dha: {
    character: "A planned, lower-density setting with occupied neighbourhoods, community retail, schools, and a broad mix of completed and newer homes.",
    access: "Routes connect towards the Islamabad Expressway and GT Road; travel time to central Islamabad varies considerably by phase and peak-hour traffic.",
    dueDiligence: "Confirm the exact phase, sector, possession and transfer position, outstanding dues, and the relevant authority record for the property.",
    suitedTo: "Families comparing managed communities, larger homes, and longer-term occupancy outside the central F sectors.",
  },
  "bahria-town": {
    character: "A large, established community with varied housing, apartments, commercial centres, schools, and recreational amenities across multiple phases.",
    access: "Connectivity differs by phase. Check the actual route to your workplace, school, and central Islamabad at the hours you expect to travel.",
    dueDiligence: "Verify the phase, plot or unit record, transfer requirements, dues, possession status, and any building-management obligations for apartments.",
    suitedTo: "Buyers and tenants seeking community services, varied budgets, and a choice between houses, apartments, plots, and commercial property.",
  },
  "f-7": {
    character: "A prime central sector with mature trees, substantial homes, active commercial areas, parks, and strong demand from local and international residents.",
    access: "F-7 offers direct links to Jinnah Avenue, Margalla Road, Blue Area, schools, and the diplomatic district, with walkability varying by sub-sector.",
    dueDiligence: "For older homes, inspect structure, services, approvals for alterations, and renovation scope. Confirm CDA records and tenancy terms independently.",
    suitedTo: "Households prioritising central access, established streets, larger plots, and proximity to business and diplomatic districts.",
  },
  "f-8": {
    character: "A centrally positioned sector combining substantial houses, newer apartments, healthcare, education, parks, and a busy commercial centre.",
    access: "Strong connections to Jinnah Avenue, Faisal Avenue, Margalla Road, and neighbouring F sectors make cross-city travel comparatively direct.",
    dueDiligence: "Apartment buyers should review building approvals, title structure, service charges, parking rights, backup systems, and management records.",
    suitedTo: "Professionals and families seeking a central address with both independent homes and managed apartment options.",
  },
  "e-11": {
    character: "A Margalla-facing area known for apartment choice, mixed-density streets, everyday retail, and a range of rental price points.",
    access: "Margalla Road supports access towards F sectors and the motorway side of the city, though congestion and the exact street approach should be tested.",
    dueDiligence: "Building-by-building review is essential. Confirm approvals, ownership documentation, utilities, parking, management, fire safety, and service charges.",
    suitedTo: "Professionals, smaller households, and investors comparing apartments, mountain outlooks, and rental demand.",
  },
  "b-17": {
    character: "A developing growth-corridor community with possession plots, new houses, improving services, and a mix of established and active construction areas.",
    access: "The motorway corridor is a key advantage, while travel to central Islamabad is longer. Compare blocks by road quality, occupancy, and daily needs.",
    dueDiligence: "Confirm the block, approval and jurisdiction, allotment and transfer record, possession, development charges, utilities, and on-ground plot location.",
    suitedTo: "Buyers weighing plot-led opportunities, newer housing, motorway access, and a longer investment or build horizon.",
  },
};

const locationKeywords: Record<string, string[]> = {
  dha: ["dha"],
  "bahria-town": ["bahria"],
  "f-7": ["f-7"],
  "f-8": ["f-8"],
  "e-11": ["e-11"],
  "b-17": ["b-17"],
};

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);

  if (!location) return { title: "Location not found" };

  return {
    title: `Property in ${location.name} — Area Guide`,
    description: `${location.description} Explore properties for sale and rent, local considerations, and related Islamabad projects.`,
    alternates: { canonical: `${siteSettings.domain}/islamabad/${location.slug}` },
    openGraph: {
      title: `${location.name} Property & Area Guide`,
      description: location.description,
      images: [{ url: location.image, alt: location.name }],
      type: "website",
    },
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);

  if (!location) notFound();

  const editorial = locationEditorial[location.slug] ?? {
    character: location.description,
    access: "Compare the exact route to work, education, healthcare, and everyday shopping at the times you expect to travel.",
    dueDiligence: "Confirm the relevant authority, ownership and transfer record, approvals, dues, utilities, and the on-ground condition of the exact property.",
    suitedTo: `Buyers and tenants comparing ${location.highlights.join(", ").toLowerCase()} in the wider Islamabad market.`,
  };
  const keywords = locationKeywords[location.slug] ?? [location.name.toLowerCase()];
  const localProperties = properties.filter((property) => {
    const searchableLocation = `${property.location} ${property.sector}`.toLowerCase();
    return property.status === "PUBLISHED" && keywords.some((keyword) => searchableLocation.includes(keyword));
  });
  const saleProperties = localProperties.filter((property) => property.purpose === "SALE");
  const rentProperties = localProperties.filter((property) => property.purpose === "RENT");
  const projectMatches = projects.filter((project) => {
    const searchableProject = `${project.title} ${project.location}`.toLowerCase();
    return keywords.some((keyword) => searchableProject.includes(keyword));
  });
  const comparisonProjects = (projectMatches.length ? projectMatches : projects.filter((project) => project.featured)).slice(0, 3);
  const discoveredTypes = [...new Set(localProperties.map((property) => property.type))];
  const popularTypes = discoveredTypes.length ? discoveredTypes : propertyTypes.slice(0, 3).map((item) => item.type);
  const nearbyLocations = locations.filter((item) => item.slug !== location.slug).slice(0, 5);

  const placeStructuredData = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: location.name,
    description: location.description,
    image: location.image,
    containedInPlace: { "@type": "City", name: "Islamabad" },
    url: `${siteSettings.domain}/islamabad/${location.slug}`,
  };

  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 pb-5 pt-7 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Islamabad", href: "/islamabad" },
            { label: location.name },
          ]}
        />
      </div>

      <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="relative min-h-[440px] overflow-hidden rounded-2xl bg-slate-200 sm:min-h-[560px]">
          <Image
            alt={`${location.name} property area in Islamabad`}
            className="object-cover"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            src={location.image}
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001B50]/95 via-[#001B50]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E7BD66]">{location.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Property in {location.name}</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-blue-50 sm:text-lg">{location.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {location.highlights.map((highlight) => (
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-sm" key={highlight}>{highlight}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Area guide</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">Living and investing in {location.name}</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Building2, title: "Area character", body: editorial.character },
              { icon: Car, title: "Access and commute", body: editorial.access },
              { icon: FileCheck2, title: "Due diligence", body: editorial.dueDiligence },
              { icon: MapPin, title: "Who it may suit", body: editorial.suitedTo },
            ].map((item) => (
              <div className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-6" key={item.title}>
                <item.icon aria-hidden="true" className="size-5 text-[#CA9C3A]" />
                <h3 className="mt-4 text-lg font-bold text-[#001B50]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">For sale</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">Properties for sale in {location.name}</h2>
          </div>
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]" href={`/buy?location=${encodeURIComponent(location.name)}`}>
            View all sale options <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        {saleProperties.length ? (
          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {saleProperties.map((property, index) => <PropertyCard key={property.id} priority={index < 3} property={property} />)}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8">
            <h3 className="text-lg font-bold text-[#001B50]">No sale listings are published for this area today</h3>
            <p className="mt-2 text-sm text-slate-600">Inventory changes frequently. Search the full marketplace or ask for an off-market shortlist.</p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link className="font-semibold text-[#0044A1]" href="/buy">Browse all homes for sale</Link>
              <Link className="font-semibold text-[#0044A1]" href={`/contact?location=${encodeURIComponent(location.name)}&purpose=buy`}>Request a shortlist</Link>
            </div>
          </div>
        )}
      </section>

      <section className="border-y border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">For rent</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">Rental properties in {location.name}</h2>
            </div>
            <Link className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]" href={`/rent?location=${encodeURIComponent(location.name)}`}>
              View all rental options <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          {rentProperties.length ? (
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rentProperties.map((property, index) => <PropertyCard key={property.id} priority={index < 3} property={property} />)}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-[#F7F9FC] p-8">
              <h3 className="text-lg font-bold text-[#001B50]">No rentals are published for this area today</h3>
              <p className="mt-2 text-sm text-slate-600">Tell us your move date, household needs, and budget to receive relevant alternatives.</p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link className="font-semibold text-[#0044A1]" href="/rent">Browse all rentals</Link>
                <Link className="font-semibold text-[#0044A1]" href={`/contact?location=${encodeURIComponent(location.name)}&purpose=rent`}>Request rental options</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="rounded-2xl bg-[#001B50] p-7 text-white sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#E7BD66]">Popular property types</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight">What buyers and tenants compare</h2>
            <ul className="mt-6 space-y-3">
              {popularTypes.map((type) => (
                <li key={type}>
                  <Link className="flex items-center justify-between rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-semibold transition hover:bg-white/10" href={`/properties?location=${encodeURIComponent(location.name)}&type=${type.toLowerCase()}`}>
                    {propertyTypeLabel(type)} <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Quick comparison checklist</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">Before you shortlist a property</h2>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Visit at different times of day", "Test the actual commute", "Confirm utilities and backup", "Inspect structure and maintenance", "Verify authority and title records", "Model all taxes and charges"].map((item) => (
                <li className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-[#001B50]" key={item}>
                  <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-[#0044A1]" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#EAF2FF] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">New developments</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">
                {projectMatches.length ? `Projects connected to ${location.name}` : "Other Islamabad projects to compare"}
              </h2>
              {!projectMatches.length ? <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">These developments are not presented as being within {location.name}; they are included as wider Islamabad alternatives for comparison.</p> : null}
            </div>
            <Link className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]" href="/projects">All projects <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {comparisonProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#001B50]">Compare nearby and alternative areas</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {nearbyLocations.map((item) => (
                  <Link className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-[#0044A1] hover:border-blue-200 hover:bg-[#EAF2FF]" href={`/islamabad/${item.slug}`} key={item.slug}>{item.name}</Link>
                ))}
              </div>
            </div>
            <Link className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#0044A1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003783] md:self-center" href={`/contact?location=${encodeURIComponent(location.name)}`}>
              Get local guidance <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(placeStructuredData).replace(/</g, "\\u003c") }} type="application/ld+json" />
    </main>
  );
}
