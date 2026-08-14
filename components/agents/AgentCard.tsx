import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Languages } from "lucide-react";

import type { Agent } from "@/lib/domain";

interface AgentCardProps {
  agent: Agent;
  listingCount?: number;
  priority?: boolean;
}

export function AgentCard({
  agent,
  listingCount = 0,
  priority = false,
}: AgentCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(0,27,80,0.12)]">
      <Link
        aria-label={`View ${agent.name}'s profile`}
        className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044A1]"
        href={`/agents/${agent.slug}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#EAF2FF]">
          <Image
            alt={`${agent.name}, ${agent.designation}`}
            className="object-cover object-top transition duration-500 group-hover:scale-[1.035]"
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            src={agent.image}
            unoptimized
          />
          {agent.verified ? (
            <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0044A1] shadow-sm">
              <BadgeCheck aria-hidden="true" className="size-4" />
              Verified advisor
            </span>
          ) : null}
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0044A1]">
            {agent.designation}
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#001B50] transition-colors group-hover:text-[#0044A1]">
            {agent.name}
          </h2>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
            {agent.bio}
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-slate-100 py-4 text-sm">
            <div>
              <dt className="flex items-center gap-1.5 text-slate-500">
                <BriefcaseBusiness aria-hidden="true" className="size-4" />
                Experience
              </dt>
              <dd className="mt-1 font-semibold text-[#001B50]">
                {agent.experienceYears} years
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-slate-500">
                <Languages aria-hidden="true" className="size-4" />
                Languages
              </dt>
              <dd className="mt-1 truncate font-semibold text-[#001B50]">
                {agent.languages.join(", ")}
              </dd>
            </div>
          </dl>
          <div className="mt-5 flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-600">
              {listingCount} active {listingCount === 1 ? "listing" : "listings"}
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]">
              View profile
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
