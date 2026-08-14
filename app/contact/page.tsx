import type { Metadata } from "next";
import { Clock3, Mail, MapPinned, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Contact Our Islamabad Property Team",
  description: "Send a secure property enquiry to Apna Islamabad Homes for buying, renting, listing, or project guidance in Islamabad.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const propertyId = typeof query.propertyId === "string" ? query.propertyId : "";
  const subject = typeof query.subject === "string" ? query.subject : propertyId ? `Enquiry about ${propertyId}` : "Property guidance";
  const contactItems = [
    siteSettings.phone ? { icon: Phone, label: "Phone", value: siteSettings.phone, href: siteSettings.phoneHref } : null,
    siteSettings.whatsapp ? { icon: MessageCircle, label: "WhatsApp", value: "Start a WhatsApp conversation", href: `https://wa.me/${siteSettings.whatsapp.replace(/\D/g, "")}` } : null,
    siteSettings.email ? { icon: Mail, label: "Email", value: siteSettings.email, href: `mailto:${siteSettings.email}` } : null,
    siteSettings.officeAddress ? { icon: MapPinned, label: "Office", value: siteSettings.officeAddress, href: siteSettings.mapUrl } : null,
    { icon: Clock3, label: "Office hours", value: siteSettings.officeHours, href: undefined },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string }[];

  return (
    <div className="bg-[#F7F9FC]">
      <section className="border-b border-blue-100 bg-[#EAF2FF]">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0044A1]">Talk to a property specialist</p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-extrabold tracking-[-0.04em] text-[#001B50] sm:text-5xl">Tell us what you’re trying to achieve.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">Share your brief, property ID, or listing details. The enquiry is recorded first, then routed to the right person for follow-up.</p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:px-8 lg:py-20">
        <aside className="space-y-5">
          <div className="rounded-2xl bg-[#001B50] p-7 text-white">
            <h2 className="text-2xl font-extrabold">Islamabad-focused support</h2>
            <p className="mt-3 text-sm leading-6 text-blue-100/80">Buying, renting, investing, or listing—your message goes to the team handling that part of the market.</p>
            <div className="mt-6 flex items-start gap-3 border-t border-white/10 pt-5"><Clock3 className="mt-0.5 size-5 text-[#EBCB85]" aria-hidden="true" /><div><p className="text-sm font-bold">Response times</p><p className="mt-1 text-sm leading-6 text-blue-100/75">Enquiries are reviewed in order. Urgent viewing requests should include the property ID and preferred timing.</p></div></div>
          </div>
          {contactItems.length ? contactItems.map(({ icon: Icon, label, value, href }) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-5"><Icon className="size-5 text-[#0044A1]" aria-hidden="true" /><p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{label}</p>{href ? <a className="mt-1 block text-sm font-extrabold text-[#001B50] hover:text-[#0044A1]" href={href}>{value}</a> : <p className="mt-1 text-sm font-extrabold text-[#001B50]">{value}</p>}</div>) : <div className="rounded-xl border border-slate-200 bg-white p-5"><Mail className="size-5 text-[#0044A1]" /><h2 className="mt-3 font-extrabold text-[#001B50]">Verified contact details pending</h2><p className="mt-2 text-sm leading-6 text-slate-600">Use the secure form. Public phone, email, and office details will appear here once the business owner supplies and verifies them.</p></div>}
        </aside>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-[#001B50]">Send a secure enquiry</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Required fields are marked with an asterisk.</p>
          <div className="mt-7"><ContactForm defaultSubject={subject} defaultPropertyId={propertyId} /></div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0044A1]">Visit Us</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#001B50] sm:text-4xl">Our Islamabad Office</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">Walk into our World Trade Center office for a private consultation over espresso.</p>

            <dl className="mt-8 space-y-5">
              <div className="flex gap-4"><MapPinned className="mt-1 size-5 shrink-0 text-[#0044A1]" aria-hidden="true" /><div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Address</dt><dd className="mt-1 font-bold leading-6 text-[#001B50]">{siteSettings.officeAddress}</dd></div></div>
              <div className="flex gap-4"><Phone className="mt-1 size-5 shrink-0 text-[#0044A1]" aria-hidden="true" /><div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Call</dt><dd className="mt-1"><a className="font-bold text-[#001B50] hover:text-[#0044A1]" href={siteSettings.phoneHref}>{siteSettings.phone}</a></dd></div></div>
              <div className="flex gap-4"><Mail className="mt-1 size-5 shrink-0 text-[#0044A1]" aria-hidden="true" /><div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Email</dt><dd className="mt-1"><a className="font-bold text-[#001B50] hover:text-[#0044A1]" href={`mailto:${siteSettings.email}`}>{siteSettings.email}</a></dd></div></div>
              <div className="flex gap-4"><Clock3 className="mt-1 size-5 shrink-0 text-[#0044A1]" aria-hidden="true" /><div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Opening hours</dt><dd className="mt-1 font-bold text-[#001B50]">{siteSettings.officeHours}</dd></div></div>
            </dl>

            <a className="mt-8 inline-flex w-fit items-center justify-center rounded-lg bg-[#0044A1] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#003785] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]" href={siteSettings.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
          </div>

          <div className="min-h-[360px] overflow-hidden rounded-2xl border border-slate-200 bg-[#EAF2FF] shadow-sm lg:min-h-[480px]">
            <iframe
              title="Map showing Apna Islamabad Homes at World Trade Center, DHA Phase 2, Islamabad"
              src={siteSettings.mapEmbedUrl}
              className="h-full min-h-[360px] w-full border-0 lg:min-h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
