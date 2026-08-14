import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

import { siteSettings } from "@/lib/site-settings";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href
        ? new URL(item.href, siteSettings.domain).toString()
        : undefined,
    })),
  };

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className={`overflow-x-auto text-sm text-slate-600 ${className}`}
      >
        <ol className="flex min-w-max items-center gap-1.5">
          {items.map((item, index) => {
            const isCurrent = index === items.length - 1;

            return (
              <li className="flex items-center gap-1.5" key={`${item.label}-${index}`}>
                {index > 0 ? (
                  <ChevronRight aria-hidden="true" className="size-4 text-slate-400" />
                ) : null}
                {item.href && !isCurrent ? (
                  <Link
                    className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044A1]"
                    href={item.href}
                  >
                    {index === 0 ? <Home aria-hidden="true" className="size-3.5" /> : null}
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isCurrent ? "page" : undefined}
                    className={isCurrent ? "font-medium text-[#001B50]" : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
    </>
  );
}
