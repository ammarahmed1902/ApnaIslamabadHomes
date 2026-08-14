import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSearch, ShieldCheck } from "lucide-react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { projects } from "@/lib/data";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "New & Featured Property Projects in Islamabad",
  description:
    "Compare verified residential and commercial projects in Islamabad, including available units, indicative pricing, amenities, and payment plans.",
  alternates: { canonical: `${siteSettings.domain}/projects` },
};

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <section className="relative overflow-hidden bg-[#001B50] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute -right-32 -top-32 size-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 right-20 size-80 rounded-full bg-[#0044A1]/30 blur-3xl" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            className="[&_a]:text-blue-100 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-blue-300"
            items={[{ label: "Home", href: "/" }, { label: "Projects" }]}
          />
          <div className="mt-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E7BD66]">Islamabad developments</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              New projects, evaluated with a clearer lens
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              Explore considered residential and commercial opportunities with transparent unit options, payment milestones, and practical due-diligence guidance.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Featured opportunities</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">
              Projects selected for closer review
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-600">
            {featuredProjects.length} active {featuredProjects.length === 1 ? "project" : "projects"} with current overview information.
          </p>
        </div>

        {projects.length ? (
          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} priority={index < 3} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-9 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <h2 className="text-xl font-bold text-[#001B50]">No projects are currently published</h2>
            <p className="mt-2 text-sm text-slate-600">Speak with our team about verified property options available now.</p>
            <Link className="mt-5 inline-flex items-center gap-2 font-semibold text-[#0044A1]" href="/contact">
              Contact our advisors <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        )}
      </section>

      <section className="border-y border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Our review approach</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">Information that supports a sound decision</h2>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              { icon: FileSearch, title: "Document-led", body: "We ask for current approvals, title information, unit schedules, and the terms that govern your booking." },
              { icon: ShieldCheck, title: "Risk-aware", body: "We distinguish reviewed information from guarantees and recommend independent professional checks where appropriate." },
              { icon: CheckCircle2, title: "Commercially clear", body: "We surface instalment milestones, additional charges, availability caveats, and delivery assumptions before you proceed." },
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
            <h2 className="text-2xl font-bold tracking-tight text-[#001B50] sm:text-3xl">Need a project shortlist built around your plan?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Tell us your budget, timeline, and preferred property type. We’ll help you compare suitable options without pressure.</p>
          </div>
          <Link className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#0044A1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#003783] md:self-center" href="/contact?subject=project-shortlist">
            Request a shortlist <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
