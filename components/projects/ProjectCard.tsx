import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Building2, MapPin } from "lucide-react";

import type { Project } from "@/lib/domain";
import { formatPropertyPrice } from "@/lib/format";

const statusLabels: Record<Project["status"], string> = {
  PRE_LAUNCH: "Pre-launch",
  ONGOING: "Under development",
  COMPLETED: "Completed",
};

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const startingPrice = project.units.length
    ? Math.min(...project.units.map((unit) => unit.priceFrom))
    : null;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(0,27,80,0.12)]">
      <Link
        aria-label={`View ${project.title}`}
        className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044A1]"
        href={`/projects/${project.slug}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <Image
            alt={`${project.title} in ${project.location}`}
            className="object-cover transition duration-500 group-hover:scale-[1.035]"
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            src={project.image}
            unoptimized
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
            <span className="rounded-full bg-[#001B50]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              {statusLabels[project.status]}
            </span>
            {project.verified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0044A1] shadow-sm">
                <BadgeCheck aria-hidden="true" className="size-4" />
                Verified
              </span>
            ) : null}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0044A1]">
            <Building2 aria-hidden="true" className="size-4" />
            {project.developer}
          </div>
          <h2 className="text-xl font-bold tracking-tight text-[#001B50] transition-colors group-hover:text-[#0044A1]">
            {project.title}
          </h2>
          <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
            <MapPin aria-hidden="true" className="size-4 shrink-0 text-[#CA9C3A]" />
            {project.location}, {project.city}
          </p>
          <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">
            {project.shortDescription}
          </p>
          <div className="mt-5 flex items-end justify-between gap-4 border-t border-slate-100 pt-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {startingPrice ? "Starting from" : "Pricing"}
              </p>
              <p className="mt-1 font-bold text-[#001B50]">
                {startingPrice ? formatPropertyPrice(startingPrice) : "Available on request"}
              </p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#EAF2FF] text-[#0044A1] transition group-hover:bg-[#0044A1] group-hover:text-white">
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
