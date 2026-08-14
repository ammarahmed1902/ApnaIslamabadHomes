import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, MapPin, ShieldCheck } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { locations } from "@/lib/data";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Islamabad Area Guides & Property Locations",
  description:
    "Compare popular Islamabad property areas, from central F sectors to DHA, Bahria Town, E-11, and B-17, with local context and current listings.",
  alternates: { canonical: `${siteSettings.domain}/islamabad` },
};

export default function IslamabadLocationsPage() {
  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <section className="relative overflow-hidden bg-[#001B50] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute -right-28 -top-40 size-[440px] rounded-full border border-white/10" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            className="[&_a]:text-blue-100 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-blue-300"
            items={[{ label: "Home", href: "/" }, { label: "Islamabad area guides" }]}
          />
          <div className="mt-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E7BD66]">Explore the capital</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Find the Islamabad location that fits your life</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              Compare established sectors, planned communities, and growth corridors using current listings and grounded local context.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Location directory</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">Popular areas to compare</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600">Each guide connects local considerations with available homes, rentals, projects, and nearby alternatives.</p>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {locations.map((location, index) => (
            <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-blue-200" key={location.slug}>
              <Link className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044A1]" href={`/islamabad/${location.slug}`}>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <Image
                    alt={`${location.name} property area`}
                    className="object-cover transition duration-500 group-hover:scale-[1.035]"
                    fill
                    priority={index < 3}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    src={location.image}
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001B50]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0044A1]">{location.eyebrow}</span>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold tracking-tight text-[#001B50] transition-colors group-hover:text-[#0044A1]">{location.name}</h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{location.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {location.highlights.slice(0, 3).map((highlight) => (
                      <li className="rounded-full bg-[#EAF2FF] px-3 py-1.5 text-xs font-medium text-[#0044A1]" key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]">
                    Explore area <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Compare beyond the asking price</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">Three lenses for choosing an area</h2>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              { icon: MapPin, title: "Daily connections", body: "Consider realistic commute times, school access, markets, healthcare, and how the route behaves at busy hours." },
              { icon: Building2, title: "Property fit", body: "Compare plot size, building age, apartment management, street character, and future maintenance—not only location labels." },
              { icon: ShieldCheck, title: "Authority and title", body: "Verification requirements differ between CDA sectors, private schemes, and cooperative developments. Confirm the relevant process." },
            ].map((item) => (
              <div className="rounded-2xl border border-slate-200 p-6" key={item.title}>
                <div className="grid size-11 place-items-center rounded-xl bg-[#EAF2FF] text-[#0044A1]"><item.icon aria-hidden="true" className="size-5" /></div>
                <h3 className="mt-5 text-lg font-bold text-[#001B50]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
