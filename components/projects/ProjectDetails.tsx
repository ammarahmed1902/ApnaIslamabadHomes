import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  FileCheck2,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { Project } from "@/lib/domain";
import { formatPropertyPrice } from "@/lib/format";

import { ProjectCard } from "./ProjectCard";

const statusLabels: Record<Project["status"], string> = {
  PRE_LAUNCH: "Pre-launch",
  ONGOING: "Under development",
  COMPLETED: "Completed",
};

interface ProjectDetailsProps {
  project: Project;
  relatedProjects: Project[];
}

export function ProjectDetails({ project, relatedProjects }: ProjectDetailsProps) {
  const startingPrice = project.units.length
    ? Math.min(...project.units.map((unit) => unit.priceFrom))
    : null;
  const inquiryHref = `/contact?project=${encodeURIComponent(project.slug)}`;
  const faqs = [
    {
      question: "What should I review before reserving a unit?",
      answer:
        "Ask for the current approval position, title and developer documents, unit schedule, payment milestones, refund terms, and the exact specification promised in the booking form. Independent legal review is recommended before payment.",
    },
    {
      question: "Are prices and unit availability guaranteed?",
      answer:
        "No. Project inventory and prices can change without notice. Our team reconfirms the selected unit, applicable charges, and payment schedule with the authorised project representative before you proceed.",
    },
    {
      question: "Can overseas buyers complete the process remotely?",
      answer:
        "Many steps can usually be coordinated remotely, including document review and video consultations. The exact signing and authorisation requirements depend on the transaction, so we confirm them case by case.",
    },
  ];

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 pb-5 pt-7 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Projects", href: "/projects" },
            { label: project.title },
          ]}
        />
      </div>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 pb-14 sm:px-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.75fr)] lg:px-8">
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl bg-slate-200 sm:min-h-[520px]">
          <Image
            alt={`${project.title} development in ${project.location}`}
            className="object-cover"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 70vw"
            src={project.image}
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001B50]/90 via-[#001B50]/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm">
                {statusLabels[project.status]}
              </span>
              {project.verified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0044A1]">
                  <BadgeCheck aria-hidden="true" className="size-4" />
                  Documentation reviewed
                </span>
              ) : null}
            </div>
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-blue-100">
              {project.developer}
            </p>
            <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 flex items-center gap-2 text-sm text-blue-50 sm:text-base">
              <MapPin aria-hidden="true" className="size-5 text-[#E7BD66]" />
              {project.location}, {project.city}
            </p>
          </div>
        </div>

        <aside className="self-start rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(0,27,80,0.09)] lg:sticky lg:top-24 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0044A1]">
            Project opportunity
          </p>
          <p className="mt-3 text-sm text-slate-500">Starting from</p>
          <p className="mt-1 text-2xl font-bold text-[#001B50]">
            {startingPrice ? formatPropertyPrice(startingPrice) : "Price on request"}
          </p>
          <dl className="mt-6 space-y-4 border-y border-slate-100 py-5 text-sm">
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-500">Developer</dt>
              <dd className="text-right font-semibold text-[#001B50]">{project.developer}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-500">Status</dt>
              <dd className="text-right font-semibold text-[#001B50]">{statusLabels[project.status]}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-500">Unit options</dt>
              <dd className="text-right font-semibold text-[#001B50]">{project.units.length}</dd>
            </div>
          </dl>
          <p className="mt-5 text-sm leading-6 text-slate-600">
            Get the latest inventory, charges, payment schedule, and available documentation before making a decision.
          </p>
          <Link
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0044A1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#003783] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
            href={inquiryHref}
          >
            Ask about this project
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#001B50] transition hover:border-blue-200 hover:bg-[#EAF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
            href="/projects"
          >
            Compare all projects
          </Link>
        </aside>
      </section>

      <section className="border-y border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Project overview</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">
              A clearer view before you commit
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-slate-600">{project.description}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Building2, label: "Developer", value: project.developer },
                { icon: MapPin, label: "Location", value: project.location },
                { icon: CalendarCheck2, label: "Current stage", value: statusLabels[project.status] },
              ].map((fact) => (
                <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-4" key={fact.label}>
                  <fact.icon aria-hidden="true" className="size-5 text-[#CA9C3A]" />
                  <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-500">{fact.label}</p>
                  <p className="mt-1 text-sm font-semibold text-[#001B50]">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {project.gallery.length > 1 ? (
        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Project gallery</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">Design and setting</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-200" key={image}>
                <Image
                  alt={`${project.title} project view ${index + 1}`}
                  className="object-cover"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  src={image}
                  unoptimized
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {project.units.length ? (
        <section className="bg-[#001B50] py-16 text-white sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#E7BD66]">Available unit types</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Compare spaces and entry prices</h2>
              <p className="mt-4 leading-7 text-blue-100">
                Indicative prices help with early comparison. Final availability, floor, view, charges, and payment terms must be reconfirmed.
              </p>
            </div>
            <div className="mt-9 overflow-hidden rounded-2xl border border-white/15">
              <div className="hidden grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] gap-4 bg-white/10 px-6 py-4 text-xs font-semibold uppercase tracking-wide text-blue-100 md:grid">
                <span>Unit</span><span>Type</span><span>Area</span><span>From</span>
              </div>
              <div className="divide-y divide-white/10">
                {project.units.map((unit) => (
                  <div className="grid gap-4 bg-white/[0.04] px-5 py-5 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] md:px-6" key={unit.title}>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-blue-200 md:hidden">Unit</span>
                      <p className="font-semibold text-white">{unit.title}</p>
                    </div>
                    <div><span className="text-xs text-blue-200 md:hidden">Type: </span><span className="text-sm text-blue-50">{unit.type}</span></div>
                    <div><span className="text-xs text-blue-200 md:hidden">Area: </span><span className="text-sm text-blue-50">{unit.area}</span></div>
                    <div><span className="text-xs text-blue-200 md:hidden">From: </span><span className="text-sm font-semibold text-white">{formatPropertyPrice(unit.priceFrom)}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {project.amenities.length ? (
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Amenities</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">Built around everyday use</h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {project.amenities.map((amenity) => (
                  <li className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F7F9FC] p-4 text-sm font-medium text-[#001B50]" key={amenity}>
                    <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-[#0044A1]" />
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.paymentPlan.length ? (
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Payment plan</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">Indicative milestones</h2>
              <ol className="mt-8 space-y-3">
                {project.paymentPlan.map((milestone, index) => (
                  <li className="flex gap-4 rounded-xl border border-slate-200 p-4" key={milestone}>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#EAF2FF] text-sm font-bold text-[#0044A1]">{index + 1}</span>
                    <div>
                      <p className="font-semibold text-[#001B50]">{milestone}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">Confirm timing, taxes, and any additional charges before booking.</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </section>

      <section className="border-y border-amber-200 bg-amber-50/70 py-12">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-[#CA9C3A] shadow-sm">
            <FileCheck2 aria-hidden="true" className="size-6" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-[#001B50]">Independent verification still matters</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              A verified label reflects our review of available information; it is not a legal guarantee. Approvals, title, inventory, and commercial terms should be checked again for your chosen unit.
            </p>
          </div>
          <Link className="inline-flex items-center gap-2 self-start rounded-xl bg-[#001B50] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0044A1] md:self-center" href={inquiryHref}>
            Request a review
            <ShieldCheck aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Common questions</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">Before you reserve</h2>
        </div>
        <div className="mt-9 space-y-3">
          {faqs.map((faq) => (
            <details className="group rounded-xl border border-slate-200 bg-white p-5 open:border-blue-200" key={faq.question}>
              <summary className="cursor-pointer list-none pr-8 font-semibold text-[#001B50] marker:hidden">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {relatedProjects.length ? (
        <section className="bg-[#EAF2FF] py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Continue comparing</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">Related Islamabad projects</h2>
              </div>
              <Link className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]" href="/projects">
                View all projects <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((relatedProject) => (
                <ProjectCard key={relatedProject.id} project={relatedProject} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
    </main>
  );
}
