import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Languages,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";

import { PropertyCard } from "@/components/property/property-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { Agent, Property } from "@/lib/domain";
import { siteSettings } from "@/lib/site-settings";
import { createWhatsAppUrl } from "@/lib/whatsapp";

interface AgentProfileProps {
  agent: Agent;
  listings: Property[];
}

export function AgentProfile({ agent, listings }: AgentProfileProps) {
  const phoneHref = siteSettings.phone ? `tel:${siteSettings.phone.replace(/\s/g, "")}` : null;
  const emailHref = siteSettings.email ? `mailto:${siteSettings.email}` : null;
  const whatsappHref = createWhatsAppUrl(
    `${siteSettings.whatsappMessage.trimEnd()}\n\nI would like to speak with ${agent.name} about property in Islamabad.`,
  );

  const profileStructuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: agent.name,
      jobTitle: agent.designation,
      description: agent.bio,
      image: agent.image,
      knowsLanguage: agent.languages,
      worksFor: {
        "@type": "Organization",
        name: siteSettings.name,
        url: siteSettings.domain,
      },
    },
  };

  return (
    <div className="bg-[#F7F9FC] text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 pb-5 pt-7 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Agents", href: "/agents" },
            { label: agent.name },
          ]}
        />
      </div>

      <section className="mx-auto grid w-full max-w-7xl gap-7 px-4 pb-16 sm:px-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:px-8">
        <div className="relative min-h-[430px] overflow-hidden rounded-2xl bg-[#EAF2FF] sm:min-h-[520px]">
          <Image
            alt={`${agent.name}, ${agent.designation}`}
            className="object-cover object-top"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 360px"
            src={agent.image}
            unoptimized
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#001B50] via-[#001B50]/70 to-transparent p-6 pt-24 text-white">
            {agent.verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0044A1]">
                <BadgeCheck aria-hidden="true" className="size-4" />
                Verified advisor
              </span>
            ) : null}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(0,27,80,0.08)] sm:p-9 lg:p-11">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">{agent.designation}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#001B50] sm:text-5xl">{agent.name}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600">{agent.bio}</p>

          <dl className="mt-9 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <BriefcaseBusiness aria-hidden="true" className="size-5 text-[#CA9C3A]" />
                <span className="mt-4 block">Experience</span>
              </dt>
              <dd className="mt-1 font-semibold text-[#001B50]">{agent.experienceYears} years</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <Languages aria-hidden="true" className="size-5 text-[#CA9C3A]" />
                <span className="mt-4 block">Languages</span>
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#001B50]">{agent.languages.join(", ")}</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <Sparkles aria-hidden="true" className="size-5 text-[#CA9C3A]" />
                <span className="mt-4 block">Active listings</span>
              </dt>
              <dd className="mt-1 font-semibold text-[#001B50]">{listings.length}</dd>
            </div>
          </dl>

          <div className="mt-9">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Specialist areas</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {agent.specializations.map((specialization) => (
                <li className="rounded-full bg-[#EAF2FF] px-3 py-2 text-sm font-medium text-[#0044A1]" key={specialization}>
                  {specialization}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 border-t border-slate-100 pt-7">
            <p className="text-sm leading-6 text-slate-600">
              Start with a confidential conversation about your preferred area, budget, timeline, and verification priorities.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {phoneHref ? (
                <a className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0044A1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#003783]" href={phoneHref}>
                  <Phone aria-hidden="true" className="size-4" /> Call the office
                </a>
              ) : null}
              {whatsappHref ? (
                <a className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700" href={whatsappHref} rel="noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp
                </a>
              ) : null}
              {emailHref ? (
                <a className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#001B50] hover:bg-[#EAF2FF]" href={emailHref}>
                  <Mail aria-hidden="true" className="size-4" /> Email
                </a>
              ) : null}
              {!phoneHref && !whatsappHref && !emailHref ? (
                <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0044A1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#003783]" href={`/contact?agent=${encodeURIComponent(agent.slug)}`}>
                  Contact {agent.name.split(" ")[0]}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Current portfolio</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">
                Active listings represented by {agent.name.split(" ")[0]}
              </h2>
            </div>
            <Link className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]" href="/properties">
              Browse all properties <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          {listings.length ? (
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {listings.map((property, index) => (
                <PropertyCard key={property.id} priority={index < 3} property={property} />
              ))}
            </div>
          ) : (
            <div className="mt-9 rounded-2xl border border-dashed border-slate-300 bg-[#F7F9FC] p-8 text-center">
              <h3 className="text-lg font-bold text-[#001B50]">No active listings on this profile today</h3>
              <p className="mt-2 text-sm text-slate-600">New opportunities may be available before they are published.</p>
              <Link className="mt-5 inline-flex items-center gap-2 font-semibold text-[#0044A1]" href={`/contact?agent=${encodeURIComponent(agent.slug)}`}>
                Ask about current options <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileStructuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
    </div>
  );
}
