import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck2, Handshake, MapPinned } from "lucide-react";

import { AgentCard } from "@/components/agents/AgentCard";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { agents, properties } from "@/lib/data";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Trusted Real Estate Agents in Islamabad",
  description:
    "Meet verified Islamabad property advisors specialising in homes, rentals, projects, plots, and commercial real estate.",
  alternates: { canonical: `${siteSettings.domain}/agents` },
};

export default function AgentsPage() {
  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <section className="relative overflow-hidden bg-[#001B50] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute -right-28 -top-36 size-[430px] rounded-full border border-white/10" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            className="[&_a]:text-blue-100 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-blue-300"
            items={[{ label: "Home", href: "/" }, { label: "Agents" }]}
          />
          <div className="mt-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E7BD66]">Local guidance, accountable service</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Meet your Islamabad property advisors</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              Work with specialists who understand the city, explain the trade-offs, and keep verification at the centre of every transaction.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Our team</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">Specialists for different property decisions</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600">Choose an advisor by expertise, or contact us and we’ll connect you with the right person.</p>
        </div>
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent, index) => (
            <AgentCard
              agent={agent}
              key={agent.id}
              listingCount={properties.filter((property) => property.agentSlug === agent.slug && property.status === "PUBLISHED").length}
              priority={index < 4}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">What to expect</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">Advice shaped around your decision</h2>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              { icon: MapPinned, title: "Local context", body: "Understand sector-level differences in access, services, demand, and property condition." },
              { icon: FileCheck2, title: "Verification first", body: "Separate assumptions from confirmed information and identify documents that need independent review." },
              { icon: Handshake, title: "Clear representation", body: "Know what we have checked, where information came from, and what still needs confirmation." },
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

      <section className="bg-[#EAF2FF] py-14 sm:py-16">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#001B50] sm:text-3xl">Not sure who to speak with?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Tell us what you’re considering and we’ll route your enquiry to the most relevant advisor.</p>
          </div>
          <Link className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#0044A1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003783] md:self-center" href="/contact?subject=advisor-match">
            Find my advisor <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
