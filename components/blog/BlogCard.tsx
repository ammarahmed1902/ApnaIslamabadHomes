import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";

import type { BlogPost } from "@/lib/domain";
import { formatDate } from "@/lib/format";

interface BlogCardProps {
  post: BlogPost;
  priority?: boolean;
  featured?: boolean;
}

export function BlogCard({
  post,
  priority = false,
  featured = false,
}: BlogCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(0,27,80,0.12)]">
      <Link
        aria-label={`Read ${post.title}`}
        className={`block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044A1] ${
          featured ? "md:grid md:grid-cols-[1.15fr_1fr]" : ""
        }`}
        href={`/blog/${post.slug}`}
      >
        <div
          className={`relative overflow-hidden bg-slate-100 ${
            featured ? "aspect-[16/10] md:aspect-auto md:min-h-[340px]" : "aspect-[16/10]"
          }`}
        >
          <Image
            alt={post.title}
            className="object-cover transition duration-500 group-hover:scale-[1.035]"
            fill
            priority={priority}
            sizes={featured ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 33vw"}
            src={post.image}
            unoptimized
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0044A1] shadow-sm">
            {post.category}
          </span>
        </div>

        <div className={`flex flex-col ${featured ? "justify-center p-6 sm:p-8" : "p-5 sm:p-6"}`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays aria-hidden="true" className="size-4 text-[#CA9C3A]" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 aria-hidden="true" className="size-4" />
              {post.readingTime}
            </span>
          </div>
          <h2
            className={`mt-4 font-bold tracking-tight text-[#001B50] transition-colors group-hover:text-[#0044A1] ${
              featured ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            {post.title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <span className="text-xs font-medium text-slate-500">By {post.author}</span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0044A1]">
              Read article
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
