import type { Metadata } from "next";
import { BadgeCheck, FileCheck2, ShieldCheck } from "lucide-react";
import { PropertySubmissionForm } from "@/components/forms/property-submission-form";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = {
  title: "List Your Property",
  description: "Submit a property for review by Apna Islamabad Homes. Listings are checked before publication.",
  alternates: { canonical: "/list-your-property" },
};

export default function ListYourPropertyPage() {
  return (
    <div className="bg-[#F7F9FC]">
      <section className="border-b border-blue-100 bg-[#EAF2FF]">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "List Your Property" }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div><p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0044A1]">For owners and authorised representatives</p><h1 className="mt-3 text-balance text-4xl font-extrabold tracking-[-0.04em] text-[#001B50] sm:text-5xl">Present your property with the details serious people need.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">Complete the guided submission. Your property stays pending until the team reviews the information and verification requirements.</p></div>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">{[[FileCheck2, "Structured submission"], [ShieldCheck, "Review before publish"], [BadgeCheck, "Clear listing status"]].map(([Icon, label]) => <div key={label as string} className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white p-4"><Icon className="size-5 text-[#0044A1]" /><span className="text-sm font-extrabold text-[#001B50]">{label as string}</span></div>)}</div>
          </div>
        </div>
      </section>
      <section className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><PropertySubmissionForm /></section>
    </div>
  );
}
