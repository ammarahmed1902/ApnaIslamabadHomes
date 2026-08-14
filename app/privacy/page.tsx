import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteSettings.name} collects, uses, shares, retains, and protects personal information.`,
  alternates: { canonical: `${siteSettings.domain}/privacy` },
};

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information we collect",
    paragraphs: [
      "We may collect information you provide directly, including your name, telephone number, email address, property requirements, messages, preferred locations, budget, and details submitted when you list a property or make an enquiry.",
      "When you use the website, technical information may be recorded automatically, such as IP address, browser and device type, referring page, pages viewed, approximate location derived from network information, timestamps, and security or diagnostic events. Cookies or similar storage may remember essential preferences and, where enabled, help us understand aggregate website use.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "2. How we use information",
    paragraphs: [
      "We use information to respond to enquiries, match property requirements, arrange viewings, support listings and transactions, maintain client records, improve the website, measure service performance, prevent abuse, protect accounts and systems, and comply with lawful obligations.",
      "We may send service-related communications about your enquiry. Marketing messages are sent only where permitted; you can ask us to stop them at any time. Opting out of marketing does not prevent necessary communications about an active request or transaction.",
    ],
  },
  {
    id: "lawful-basis",
    title: "3. Basis for processing",
    paragraphs: [
      "Depending on the circumstances and applicable law, we process information because it is needed to take steps you request, perform an agreement, pursue legitimate business and security interests, comply with legal obligations, or because you have provided consent. Where processing depends on consent, you may withdraw it for future use.",
    ],
  },
  {
    id: "sharing",
    title: "4. When information is shared",
    paragraphs: [
      "We may share relevant information with property owners, buyers, tenants, authorised agents, developers, professional advisers, and service providers when needed to progress your request. Providers may support hosting, communications, analytics, security, document handling, or customer operations and should use information only for the agreed service.",
      "We may also disclose information where required by law, court order, regulatory request, or to protect people, property, legal rights, and the integrity of our services. We do not sell personal information as a standalone product.",
    ],
  },
  {
    id: "retention-security",
    title: "5. Retention and security",
    paragraphs: [
      "We retain information for as long as reasonably needed for the purpose collected, active client or transaction requirements, dispute management, fraud prevention, recordkeeping, and legal obligations. Retention periods vary by record type and relationship.",
      "We use administrative, technical, and organisational safeguards designed to reduce unauthorised access, alteration, loss, or disclosure. No internet or storage system can be guaranteed completely secure, so please avoid sending unnecessary sensitive information through general enquiry forms.",
    ],
  },
  {
    id: "choices-rights",
    title: "6. Your choices and rights",
    paragraphs: [
      "Subject to applicable law and appropriate identity checks, you may ask whether we hold information about you, request access or correction, object to or restrict certain uses, withdraw consent, request deletion where retention is no longer required, or raise a concern about our handling of your information.",
      "Browser settings can control many cookies, although blocking essential storage may affect website features. You can unsubscribe from marketing using the method included in the message or by contacting us.",
    ],
  },
  {
    id: "international-children",
    title: "7. International processing and children",
    paragraphs: [
      "Some technology providers may process information in other countries. Where this occurs, we take reasonable steps to use providers and arrangements appropriate to the information and applicable requirements.",
      "Our services are intended for adults making property decisions and are not directed to children. If you believe a child has provided personal information without appropriate involvement of a parent or guardian, please contact us.",
    ],
  },
  {
    id: "updates-contact",
    title: "8. Updates and contact",
    paragraphs: [
      "We may update this policy to reflect service, legal, or operational changes. The revised date will appear on this page, and material changes may be communicated through an appropriate additional notice.",
      "For privacy questions or requests, use our contact page and state that your message concerns privacy. Please do not send identity documents until we explain a secure and necessary verification method.",
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <section className="border-b border-blue-100 bg-white">
        <div className="mx-auto w-full max-w-5xl px-4 pb-12 pt-7 sm:px-6 sm:pb-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]} />
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Legal information</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#001B50] sm:text-5xl">Privacy policy</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
            This policy explains how {siteSettings.name} handles personal information when you visit our website, contact us, submit a property, or use our advisory and brokerage services.
          </p>
          <p className="mt-5 text-sm font-medium text-slate-500">Last updated: 14 August 2026</p>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-5xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8">
        <aside className="self-start lg:sticky lg:top-24">
          <nav aria-label="Privacy policy sections" className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">On this page</p>
            <ol className="mt-4 space-y-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a className="text-sm font-medium text-[#0044A1] hover:underline" href={`#${section.id}`}>{section.title.replace(/^\d+\.\s/, "")}</a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.04)] sm:p-9">
          <section className="scroll-mt-28" id="who-we-are">
            <h2 className="text-2xl font-bold text-[#001B50]">Who we are</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              In this policy, “we”, “us”, and “our” refer to {siteSettings.name}. The person or organisation deciding why and how information is used will depend on the service relationship and applicable law.
            </p>
          </section>
          {sections.map((section) => (
            <section className="scroll-mt-28 border-t border-slate-100 pt-8 mt-8" id={section.id} key={section.id}>
              <h2 className="text-2xl font-bold text-[#001B50]">{section.title}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => <p className="text-sm leading-7 text-slate-600" key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
          <div className="mt-9 rounded-xl bg-[#EAF2FF] p-5">
            <p className="font-semibold text-[#001B50]">Have a privacy question?</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Use the contact form and select or mention privacy so your request can be routed appropriately.</p>
            <Link className="mt-4 inline-flex font-semibold text-[#0044A1] hover:underline" href="/contact?subject=privacy">Contact us about privacy</Link>
          </div>
        </article>
      </div>
    </main>
  );
}
