import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Website Terms of Use",
  description: `Terms governing access to the ${siteSettings.name} website, property information, enquiries, and related services.`,
  alternates: { canonical: `${siteSettings.domain}/terms` },
};

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance and scope",
    paragraphs: [
      `These terms govern access to the ${siteSettings.name} website and related online features. By using the website, you agree to these terms and our privacy policy. If you use the website for an organisation, you confirm you are authorised to act for it.`,
      "A separate written agency, listing, reservation, tenancy, sale, or service agreement may apply to a particular transaction. If that signed agreement conflicts with these website terms on the same subject, the signed agreement governs to the extent of the conflict.",
    ],
  },
  {
    id: "information-not-advice",
    title: "2. Property information is not a guarantee",
    paragraphs: [
      "Listings, prices, measurements, photographs, availability, project timelines, maps, descriptions, yields, and market commentary are provided for initial information and comparison. They may come from owners, developers, agents, public sources, or other third parties and can change or contain errors.",
      "A verified label describes a review of specified information available at a point in time. It does not guarantee ownership, approval, condition, dimensions, availability, future value, completion, rental return, or legal compliance.",
    ],
  },
  {
    id: "your-verification",
    title: "3. Your verification responsibilities",
    paragraphs: [
      "Before making a commitment or payment, you should independently inspect the property and verify identity, authority, title and transfer records, approvals, dues, dimensions, condition, utilities, taxes, charges, contract terms, payment recipient, and any matter important to your decision.",
      "Nothing on the website is legal, tax, financial, engineering, valuation, or investment advice. Use appropriately qualified independent professionals and the relevant authority for specialist verification.",
    ],
  },
  {
    id: "enquiries-transactions",
    title: "4. Enquiries and transactions",
    paragraphs: [
      "Submitting an enquiry does not reserve a property, fix a price, create an agency relationship, or oblige any party to transact. A transaction exists only when the required parties enter an appropriate binding agreement and any applicable conditions are satisfied.",
      "Unless we confirm otherwise in writing, do not send money, identity documents, original documents, passwords, one-time codes, or banking credentials through a general website form or to a person claiming to represent us.",
    ],
  },
  {
    id: "user-conduct",
    title: "5. Acceptable use",
    paragraphs: [
      "You must provide information you are entitled to share and must not use the website unlawfully, impersonate another person, submit misleading listings, infringe rights, distribute malware, interfere with security, scrape at disruptive scale, attempt unauthorised access, or use website content to facilitate fraud or discrimination.",
      "If you submit property information or media, you confirm that you have authority to do so and grant us a non-exclusive licence to store, format, reproduce, and display that material as needed to review and market the listing. You remain responsible for accuracy and third-party rights.",
    ],
  },
  {
    id: "intellectual-property",
    title: "6. Intellectual property",
    paragraphs: [
      `The website design, brand, software, original text, and other materials owned by ${siteSettings.name} or its licensors are protected by applicable intellectual-property laws. You may view and share links for personal property research, but may not republish, sell, remove notices from, or create a competing database from protected content without permission.`,
    ],
  },
  {
    id: "third-parties",
    title: "7. Third parties and external services",
    paragraphs: [
      "The website may link to maps, messaging services, social networks, developer materials, authorities, or other third parties. Their services and information are governed by their own terms and practices. A link or communication option does not mean we control or endorse every third-party statement.",
    ],
  },
  {
    id: "availability-liability",
    title: "8. Availability and responsibility",
    paragraphs: [
      "We aim to keep the website useful and secure but do not promise uninterrupted access or that every error will be corrected immediately. We may modify, suspend, restrict, or remove content and access to protect users, comply with law, or operate the service.",
      "To the extent permitted by applicable law, we are not responsible for indirect, consequential, or speculative loss arising solely from reliance on website information, third-party conduct, or unavailable services. Nothing in these terms excludes responsibility that cannot lawfully be excluded or limits rights you may have under mandatory law.",
    ],
  },
  {
    id: "law-changes-contact",
    title: "9. Governing law, changes, and contact",
    paragraphs: [
      "These terms are governed by the laws of Pakistan. Subject to any mandatory forum or dispute-resolution requirement, disputes relating to these website terms will be submitted to courts of competent jurisdiction in Islamabad.",
      "We may update these terms for legal, security, operational, or service changes. Updated terms apply from the date shown on this page; continued use after that date indicates acceptance to the extent permitted by law.",
      "Questions about these terms can be sent through our contact page. For a transaction-specific issue, include the property or project reference but do not include passwords, one-time codes, or unnecessary identity documents.",
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <section className="border-b border-blue-100 bg-white">
        <div className="mx-auto w-full max-w-5xl px-4 pb-12 pt-7 sm:px-6 sm:pb-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of use" }]} />
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Legal information</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#001B50] sm:text-5xl">Website terms of use</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
            These terms set the ground rules for using our website and explain important limits around property information, verification, and transactions.
          </p>
          <p className="mt-5 text-sm font-medium text-slate-500">Last updated: 14 August 2026</p>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-5xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8">
        <aside className="self-start lg:sticky lg:top-24">
          <nav aria-label="Terms sections" className="rounded-2xl border border-slate-200 bg-white p-5">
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
          {sections.map((section, index) => (
            <section className={`scroll-mt-28 ${index ? "mt-8 border-t border-slate-100 pt-8" : ""}`} id={section.id} key={section.id}>
              <h2 className="text-2xl font-bold text-[#001B50]">{section.title}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => <p className="text-sm leading-7 text-slate-600" key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
          <div className="mt-9 rounded-xl bg-[#EAF2FF] p-5">
            <p className="font-semibold text-[#001B50]">Need clarification?</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Contact us with the relevant property or project reference and a concise description of your question.</p>
            <Link className="mt-4 inline-flex font-semibold text-[#0044A1] hover:underline" href="/contact?subject=terms">Contact our team</Link>
          </div>
        </article>
      </div>
    </main>
  );
}
