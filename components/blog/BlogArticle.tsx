import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, UserRound } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { BlogPost } from "@/lib/domain";
import { formatDate } from "@/lib/format";
import { siteSettings } from "@/lib/site-settings";

import { BlogCard } from "./BlogCard";

interface BlogArticleProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

const readerRoutes: Record<string, { href: string; label: string }> = {
  "Buyer guide": { href: "/buy", label: "Explore homes for sale" },
  Investment: { href: "/projects", label: "Compare Islamabad projects" },
  Renting: { href: "/rent", label: "Browse rentals" },
};

export function BlogArticle({ post, relatedPosts }: BlogArticleProps) {
  const readerRoute = readerRoutes[post.category] ?? {
    href: "/properties",
    label: "Browse properties",
  };
  const articleUrl = `${siteSettings.domain}/blog/${post.slug}`;
  const isEditorialTeam = post.author.includes("Apna Islamabad Homes");

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: [post.image],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: articleUrl,
    articleSection: post.category,
    author: {
      "@type": isEditorialTeam ? "Organization" : "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteSettings.name,
      url: siteSettings.domain,
    },
  };

  return (
    <main className="bg-white text-slate-900">
      <section className="border-b border-blue-100 bg-[#F7F9FC]">
        <div className="mx-auto w-full max-w-5xl px-4 pb-12 pt-7 sm:px-6 sm:pb-16 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
          <header className="mt-10 max-w-4xl">
            <span className="inline-flex rounded-full bg-[#EAF2FF] px-3 py-1.5 text-xs font-semibold text-[#0044A1]">
              {post.category}
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#001B50] sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{post.excerpt}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2 font-medium text-[#001B50]">
                <UserRound aria-hidden="true" className="size-4 text-[#CA9C3A]" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" className="size-4" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 aria-hidden="true" className="size-4" />
                {post.readingTime}
              </span>
            </div>
          </header>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/8] min-h-[320px] overflow-hidden rounded-2xl bg-slate-200">
          <Image
            alt={post.title}
            className="object-cover"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            src={post.image}
            unoptimized
          />
        </div>
      </div>

      <section className="mx-auto grid w-full max-w-5xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_260px] lg:px-8">
        <article className="min-w-0">
          <div className="space-y-7 text-[17px] leading-8 text-slate-700">
            {post.content.map((paragraph, index) => (
              <div key={`${post.id}-${index}`}>
                {index === 1 ? (
                  <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#001B50]">
                    What to examine carefully
                  </h2>
                ) : null}
                {index === 2 ? (
                  <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#001B50]">
                    Turn the advice into a decision
                  </h2>
                ) : null}
                <p>{paragraph}</p>
              </div>
            ))}
          </div>

          <aside className="my-10 rounded-2xl border border-blue-100 bg-[#EAF2FF] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#001B50]">A useful working rule</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Keep a written record of every important claim, request the supporting document, and ask an independent professional to review anything that affects ownership, approvals, payment, or possession.
            </p>
          </aside>

          <section className="rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#001B50]">Before your next property conversation</h2>
            <ul className="mt-5 space-y-3">
              {[
                "Write down your non-negotiables, budget ceiling, and decision timeline.",
                "Separate confirmed facts from marketing statements and verbal assurances.",
                "Do not transfer funds until the recipient, purpose, and written terms are verified.",
              ].map((item) => (
                <li className="flex gap-3 text-sm leading-6 text-slate-600" key={item}>
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#0044A1]" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-10 flex flex-col gap-5 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-sm leading-6 text-slate-500">
              This article is general information, not legal, tax, or financial advice. Circumstances and authority requirements vary by property.
            </p>
            <Link className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#0044A1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#003783] sm:self-center" href={readerRoute.href}>
              {readerRoute.label} <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </article>

        <aside className="self-start lg:sticky lg:top-24">
          <div className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0044A1]">Need local context?</p>
            <h2 className="mt-3 text-lg font-bold text-[#001B50]">Discuss your property plan</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">An advisor can help you identify the next questions and suitable areas to compare.</p>
            <Link className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]" href="/contact?subject=property-guidance">
              Speak with an advisor <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="mt-4 rounded-2xl border border-slate-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Article details</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Category</dt><dd className="font-medium text-[#001B50]">{post.category}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Published</dt><dd className="font-medium text-[#001B50]">{formatDate(post.publishedAt)}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Reading time</dt><dd className="font-medium text-[#001B50]">{post.readingTime}</dd></div>
            </dl>
          </div>
        </aside>
      </section>

      {relatedPosts.length ? (
        <section className="border-t border-blue-100 bg-[#F7F9FC] py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0044A1]">Keep reading</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001B50]">More practical property guidance</h2>
              </div>
              <Link className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]" href="/blog">
                All insights <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
    </main>
  );
}
