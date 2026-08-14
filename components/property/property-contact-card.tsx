import { ArrowRight, MessageCircle, Phone, Send, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Agent, Property } from "@/lib/domain";
import { siteSettings } from "@/lib/site-settings";
import { propertyWhatsAppUrl } from "@/lib/whatsapp";

type PropertyContactCardProps = {
  agent?: Agent;
  property: Property;
};

function phoneHref(): string | null {
  const number = siteSettings.phone.replace(/[^+\d]/g, "");
  return number ? `tel:${number}` : null;
}

export function PropertyContactCard({ agent, property }: PropertyContactCardProps) {
  const inquiryHref = `/contact?propertyId=${encodeURIComponent(property.propertyId)}&property=${encodeURIComponent(property.title)}`;
  const whatsappHref = propertyWhatsAppUrl(property, siteSettings.domain);
  const callHref = phoneHref();

  return (
    <>
      <aside className="sticky top-24 hidden rounded-2xl border border-[#D7E2F2] bg-white p-6 shadow-[0_18px_45px_rgba(0,27,80,0.10)] lg:block" aria-labelledby="contact-agent-heading">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0044A1]">
          Arrange a private viewing
        </p>
        <h2 id="contact-agent-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-[#001B50]">
          Speak with a local advisor
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#667085]">
          Ask about availability, documents, viewing times, or comparable properties.
        </p>

        {agent ? (
          <Link
            href={`/agents/${agent.slug}`}
            className="mt-5 flex items-center gap-3 rounded-xl border border-[#E4E7EC] p-3 transition hover:border-[#B7C7DE] hover:bg-[#F7F9FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
          >
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-[#EAF2FF]">
              <Image
                src={agent.image}
                alt={agent.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-bold text-[#101828]">{agent.name}</span>
              <span className="block truncate text-xs text-[#667085]">{agent.designation}</span>
            </span>
            <ArrowRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-[#0044A1]" />
          </Link>
        ) : null}

        <div className="mt-5 space-y-3">
          <Link
            href={inquiryHref}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-5 text-sm font-bold text-white transition hover:bg-[#003780] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
          >
            <Send aria-hidden="true" className="size-4" />
            Send an inquiry
          </Link>
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-emerald-600 bg-white px-5 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              WhatsApp
            </a>
          ) : null}
          {callHref ? (
            <a
              href={callHref}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-5 text-sm font-bold text-[#001B50] transition hover:border-[#0044A1] hover:text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
            >
              <Phone aria-hidden="true" className="size-4" />
              Call the property team
            </a>
          ) : null}
        </div>

        <p className="mt-5 text-center text-xs leading-5 text-[#667085]">
          Please quote property ID <strong className="text-[#344054]">{property.propertyId}</strong>.
        </p>
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D0D5DD] bg-white/95 p-3 shadow-[0_-10px_30px_rgba(0,27,80,0.12)] backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-emerald-600 text-sm font-bold text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              WhatsApp
            </a>
          ) : callHref ? (
            <a
              href={callHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#0044A1] text-sm font-bold text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
            >
              <Phone aria-hidden="true" className="size-4" />
              Call
            </a>
          ) : agent ? (
            <Link
              href={`/agents/${agent.slug}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#0044A1] text-sm font-bold text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
            >
              <UserRound aria-hidden="true" className="size-4" />
              View agent
            </Link>
          ) : (
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#0044A1] text-sm font-bold text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
            >
              <UserRound aria-hidden="true" className="size-4" />
              Contact team
            </Link>
          )}
          <Link
            href={inquiryHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-4 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
          >
            <Send aria-hidden="true" className="size-4" />
            Send inquiry
          </Link>
        </div>
      </div>
    </>
  );
}

