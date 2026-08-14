import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Headphones,
  Home,
  Landmark,
  MapPinned,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
} from "lucide-react";
import { AgentCard } from "@/components/agents/agent-card";
import { BlogCard } from "@/components/blog/blog-card";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { ProjectCard } from "@/components/projects/project-card";
import { PropertyCard } from "@/components/property/property-card";
import { agents, blogPosts, locations, projects, properties, propertyTypes, testimonials } from "@/lib/data";
import { HomeHero } from "./hero";
import { SectionHeading } from "./section-heading";

const typeIcons = { HOUSE: Home, APARTMENT: Building2, PLOT: Landmark, OFFICE: Store } as const;

export function HomePageContent() {
  const featured = properties.filter((property) => property.featured).slice(0, 3);
  const latest = [...properties].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);

  return (
    <>
      <HomeHero />

      <section className="bg-[#F7F9FC] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Curated selection" title="Featured properties worth a closer look" description="A focused collection of verified homes and commercial opportunities, selected for location, presentation, and clarity of information." href="/properties?featured=true" linkLabel="View featured properties" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{featured.map((property) => <PropertyCard key={property.id} property={property} />)}</div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Browse your way" title="Start with the property type that fits" description="Move from broad intent to a shortlist you can actually evaluate." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {propertyTypes.map((item) => {
              const Icon = typeIcons[item.type];
              return (
                <Link key={item.type} href={`/properties?type=${item.type}`} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_40px_rgba(0,27,80,0.08)]">
                  <span className="grid size-12 place-items-center rounded-xl bg-[#EAF2FF] text-[#0044A1]"><Icon className="size-6" aria-hidden="true" /></span>
                  <h3 className="mt-5 text-xl font-extrabold text-[#001B50]">{item.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0044A1]">Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#001B50] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading inverse eyebrow="New developments" title="Projects reviewed with a sharper lens" description="Explore unit choices, payment structures, location context, and the details that matter before you register interest." href="/projects" linkLabel="Explore all projects" />
          <div className="grid gap-6 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Local guides" title="Popular Islamabad locations" description="Understand the character, inventory, and everyday advantages of the areas people ask about most." href="/properties" linkLabel="Browse every location" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <Link key={location.slug} href={`/islamabad/${location.slug}`} className="group relative isolate min-h-64 overflow-hidden rounded-2xl bg-[#001B50] text-white">
                <Image src={location.image} alt={`${location.name} property`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="-z-20 object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#001B50] via-[#001B50]/50 to-transparent" />
                <div className="flex h-full min-h-64 flex-col justify-end p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EBCB85]">{location.eyebrow}</p>
                  <h3 className="mt-2 text-2xl font-extrabold">{location.name}</h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold">View local guide <ArrowRight className="size-4" aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-blue-100 bg-[#EAF2FF] py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0044A1]">Why Apna Islamabad Homes</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] text-[#001B50] sm:text-4xl">A property decision deserves more than a listing link.</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">We bring structure to the search: clear information, local context, responsive follow-up, and a process that gives due diligence the time it needs.</p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#0044A1] px-5 py-3 text-sm font-bold text-white hover:bg-[#003785]">Our approach <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [ShieldCheck, "Verification-minded", "We organise listing, ownership, and project information so the next check is clear."],
              [MapPinned, "Islamabad context", "Advice reflects sector access, community maturity, demand, and everyday livability."],
              [Scale, "Transparent trade-offs", "You see what suits the brief, what does not, and what still needs confirmation."],
              [Headphones, "Responsive guidance", "One accountable point of contact from shortlist through documented follow-up."],
            ].map(([Icon, title, copy]) => (
              <div key={title as string} className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                <Icon className="size-6 text-[#0044A1]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-extrabold text-[#001B50]">{title as string}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Fresh inventory" title="Latest verified properties" description="Recently published opportunities across Islamabad's residential and commercial market." href="/properties?sort=newest" linkLabel="See all latest listings" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{latest.map((property) => <PropertyCard key={property.id} property={property} />)}</div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden rounded-2xl bg-[#0044A1] px-6 py-12 text-white sm:px-10 lg:px-14">
            <div className="absolute -right-16 -top-20 -z-10 size-72 rounded-full border-[46px] border-white/5" />
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#EBCB85]">For owners and landlords</p>
                <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">List with a team that presents the details properly.</h2>
                <p className="mt-4 text-base leading-7 text-blue-50/85">Submit the essentials securely. We’ll review the information before anything is represented as a verified public listing.</p>
              </div>
              <Link href="/list-your-property" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-extrabold text-[#001B50] hover:bg-blue-50">List Your Property <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="People behind the advice" title="Meet our featured property specialists" description="Verified profiles with clear areas of focus, so you know who is handling your brief." href="/agents" linkLabel="Meet every agent" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {agents.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={agent}
                listingCount={properties.filter(
                  (property) =>
                    property.status === "PUBLISHED" &&
                    property.agentSlug === agent.slug,
                ).length}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Client perspective" title="Clarity people remember" description="What clients value most is not pressure—it is knowing what has been checked and what happens next." />
          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.id} className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-7">
                <Sparkles className="size-5 text-[#CA9C3A]" aria-hidden="true" />
                <blockquote className="mt-5 text-base leading-7 text-slate-700">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-[#001B50] text-xs font-extrabold text-white">{testimonial.initials}</span>
                  <span><span className="block text-sm font-extrabold text-[#001B50]">{testimonial.name}</span><span className="mt-0.5 block text-xs text-slate-500">{testimonial.role}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Real estate insights" title="Make the next decision better informed" description="Practical guides on due diligence, renting, location choice, and project evaluation." href="/blog" linkLabel="Read all insights" />
          <div className="grid gap-6 lg:grid-cols-3">{blogPosts.map((post) => <BlogCard key={post.id} post={post} />)}</div>
        </div>
      </section>

      <section className="bg-[#0044A1] py-14 text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#EBCB85]"><CheckCircle2 className="size-4" aria-hidden="true" /> Market notes, not marketing noise</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em]">Get useful Islamabad property updates.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">Occasional guides, new verified inventory, and project updates. No daily noise.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
