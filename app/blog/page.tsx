import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, FileCheck2, MapPinned } from "lucide-react";

import { BlogCard } from "@/components/blog/BlogCard";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { blogPosts } from "@/lib/data";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Islamabad Real Estate Insights & Guides",
  description:
    "Practical Islamabad property guides covering document verification, buying, renting, projects, and informed real-estate decisions.",
  alternates: { canonical: `${siteSettings.domain}/blog` },
};

export default function BlogPage() {
  const sortedPosts = [...blogPosts].sort(
    (left, right) => new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime(),
  );
  const [featuredPost, ...latestPosts] = sortedPosts;
  const categories = [...new Set(sortedPosts.map((post) => post.category))];

  return (
    <main className="bg-[#F7F9FC] text-slate-900">
      <section className="relative overflow-hidden bg-[#001B50] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute -right-24 -top-36 size-[430px] rounded-full border border-white/10" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            className="[&_a]:text-blue-100 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-blue-300"
            items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
          />
          <div className="mt-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E7BD66]">Real estate insights</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Better context for your next property decision</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              Clear, locally grounded guidance for buyers, tenants, owners, and investors navigating Islamabad real estate.
            </p>
            <div className="mt-7 flex flex-wrap gap-2" aria-label="Article categories">
              {categories.map((category) => (
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50" key={category}>{category}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {featuredPost ? (
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Featured guide</p>
            <BlogCard featured post={featuredPost} priority />
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <h2 className="text-xl font-bold text-[#001B50]">New guides are being prepared</h2>
            <p className="mt-2 text-sm text-slate-600">In the meantime, our advisors can answer questions about your property plan.</p>
            <Link className="mt-5 inline-flex items-center gap-2 font-semibold text-[#0044A1]" href="/contact">
              Contact an advisor <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        )}

        {latestPosts.length ? (
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Latest articles</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">Practical reading, without the hype</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-slate-600">Written to help you ask better questions and recognise where professional verification is needed.</p>
            </div>
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {latestPosts.map((post) => <BlogCard key={post.id} post={post} />)}
            </div>
          </div>
        ) : null}
      </section>

      <section className="border-y border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Editorial principles</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50] sm:text-4xl">Useful information earns trust</h2>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              { icon: MapPinned, title: "Locally relevant", body: "Examples and considerations reflect Islamabad sectors, societies, authorities, and real transaction questions." },
              { icon: FileCheck2, title: "Careful with claims", body: "We distinguish general guidance from legal, tax, financial, or authority-specific advice." },
              { icon: BookOpenCheck, title: "Built for action", body: "Each guide is designed to improve your checklist, comparison, or next conversation." },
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
    </main>
  );
}
