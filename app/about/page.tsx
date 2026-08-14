import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  MapPinned,
  Scale,
  SearchCheck,
} from "lucide-react";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "About Apna Islamabad Homes",
  description:
    "Learn how Apna Islamabad Homes combines local market knowledge, careful verification, and transparent advice for property decisions in Islamabad.",
  alternates: { canonical: `${siteSettings.domain}/about` },
};

export default function AboutPage() {
  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: siteSettings.name,
    url: siteSettings.domain,
    description: siteSettings.description,
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
    ],
    ...(siteSettings.phone ? { telephone: siteSettings.phone } : {}),
    ...(siteSettings.email ? { email: siteSettings.email } : {}),
    openingHours: siteSettings.openingHoursStructured,
    hasMap: siteSettings.mapUrl,
    ...(siteSettings.officeAddress
      ? { address: { "@type": "PostalAddress", streetAddress: siteSettings.officeAddress } }
      : {}),
  };

  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <section className="relative overflow-hidden bg-[#001B50] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute -right-24 -top-32 size-[420px] rounded-full border border-white/10" />
        <div className="absolute -bottom-24 left-1/3 size-64 rounded-full bg-[#0044A1]/30 blur-3xl" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            className="[&_a]:text-blue-100 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-blue-300"
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E7BD66]">About {siteSettings.name}</p>
              <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Property guidance built on clarity, not pressure
              </h1>
            </div>
            <p className="max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
              We help people buy, rent, sell, and evaluate Islamabad property with local context, careful questions, and a transparent view of what has—and has not—been verified.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Why we exist</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">A calmer way to navigate a high-stakes decision</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              Islamabad real estate is highly local. The meaning of a document, transfer process, possession status, service level, or realistic commute can change from one sector, society, building, and project to another.
            </p>
            <p>
              {siteSettings.name} brings those details into the conversation early. Our aim is to make listings easier to compare, explain the questions that still need answers, and connect clients with relevant properties without manufacturing urgency.
            </p>
            <p>
              We are a property advisory and brokerage platform—not a regulator, law firm, bank, or valuation authority. Where a decision requires legal, tax, financial, engineering, or authority confirmation, we encourage independent professional review.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Our principles</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">How trust shows up in the work</h2>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: SearchCheck, title: "Verify before amplifying", body: "We review available listing information and clearly identify matters that need confirmation." },
            { icon: Scale, title: "Explain the trade-offs", body: "A good recommendation includes constraints, risks, alternatives, and the cost of waiting or acting." },
            { icon: HeartHandshake, title: "Respect the decision", body: "Clients set the pace. Our role is to improve the evidence and process, not force an outcome." },
            { icon: MapPinned, title: "Stay locally specific", body: "Advice should reflect the actual sector, building, scheme, route, and authority involved." },
          ].map((principle) => (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.05)]" key={principle.title}>
              <div className="grid size-11 place-items-center rounded-xl bg-[#EAF2FF] text-[#0044A1]"><principle.icon aria-hidden="true" className="size-5" /></div>
              <h3 className="mt-5 text-lg font-bold text-[#001B50]">{principle.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#001B50] py-16 text-white sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#E7BD66]">A practical process</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">From brief to informed next step</h2>
            <p className="mt-5 max-w-md leading-7 text-blue-100">The process adapts to buying, renting, selling, or project evaluation, while keeping the same evidence-led rhythm.</p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Define the brief", body: "Clarify purpose, budget, timing, must-haves, constraints, and who will make the decision." },
              { title: "Build a relevant shortlist", body: "Compare locations and properties against the brief, with obvious trade-offs made visible." },
              { title: "Inspect and question", body: "Review the property, services, neighbourhood, records, terms, and any claims that influence value." },
              { title: "Coordinate the next step", body: "Support negotiation and documentation while keeping professional verification in the right hands." },
            ].map((step, index) => (
              <li className="rounded-2xl border border-white/15 bg-white/[0.06] p-6" key={step.title}>
                <span className="grid size-9 place-items-center rounded-full bg-white text-sm font-bold text-[#0044A1]">{index + 1}</span>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Verification boundaries</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">What our “verified” language means</h2>
            <p className="mt-5 text-sm leading-7 text-slate-600">
              A verified label means we have reviewed specific information available to us at a point in time. It does not replace a fresh authority search, legal opinion, survey, valuation, or guarantee ownership, approval, condition, availability, or future value.
            </p>
          </div>
          <ul className="space-y-3">
            {[
              "Ask what was checked, by whom, and when.",
              "Reconfirm records and commercial terms for the exact property or unit.",
              "Use appropriately qualified independent advisers for specialist matters.",
              "Keep written evidence of representations, payments, and agreed conditions.",
            ].map((item) => (
              <li className="flex gap-3 rounded-xl border border-slate-200 bg-[#F7F9FC] p-4 text-sm font-medium text-[#001B50]" key={item}>
                <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-[#0044A1]" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#EAF2FF] py-14 sm:py-16">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#001B50] sm:text-3xl">Let’s start with what you need</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Share your location, budget, timing, and priorities. We’ll suggest a practical next step.</p>
          </div>
          <Link className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#0044A1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003783] md:self-center" href="/contact">
            Contact our team <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData).replace(/</g, "\\u003c") }} type="application/ld+json" />
    </main>
  );
}
