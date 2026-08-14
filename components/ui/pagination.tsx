import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import type { PropertySearchParams } from "@/lib/search";

type PaginationProps = {
  basePath: string;
  currentPage: number;
  params: PropertySearchParams;
  totalPages: number;
};

function pageHref(
  basePath: string,
  params: PropertySearchParams,
  page: number,
): string {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value && key !== "page") query.set(key, value);
  });
  if (page > 1) query.set("page", String(page));
  const serialized = query.toString();
  return serialized ? `${basePath}?${serialized}` : basePath;
}

function visiblePages(currentPage: number, totalPages: number): number[] {
  const candidates = [1, currentPage - 1, currentPage, currentPage + 1, totalPages];
  return [...new Set(candidates.filter((page) => page >= 1 && page <= totalPages))].sort(
    (a, b) => a - b,
  );
}

export function Pagination({
  basePath,
  currentPage,
  params,
  totalPages,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = visiblePages(currentPage, totalPages);

  return (
    <nav aria-label="Property result pages" className="mt-10 flex items-center justify-center gap-2">
      {currentPage > 1 ? (
        <Link
          href={pageHref(basePath, params, currentPage - 1)}
          aria-label="Previous page"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-[#D0D5DD] bg-white text-[#344054] transition hover:border-[#0044A1] hover:text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </Link>
      ) : (
        <span aria-hidden="true" className="size-10" />
      )}

      {pages.map((page, index) => {
        const previousPage = pages[index - 1];
        return (
          <span key={page} className="contents">
            {previousPage && page - previousPage > 1 ? (
              <span aria-hidden="true" className="px-1 text-[#98A2B3]">
                …
              </span>
            ) : null}
            <Link
              href={pageHref(basePath, params, page)}
              aria-current={page === currentPage ? "page" : undefined}
              aria-label={`Page ${page}`}
              className={`inline-flex size-10 items-center justify-center rounded-lg border text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1] ${
                page === currentPage
                  ? "border-[#0044A1] bg-[#0044A1] text-white"
                  : "border-[#D0D5DD] bg-white text-[#344054] hover:border-[#0044A1] hover:text-[#0044A1]"
              }`}
            >
              {page}
            </Link>
          </span>
        );
      })}

      {currentPage < totalPages ? (
        <Link
          href={pageHref(basePath, params, currentPage + 1)}
          aria-label="Next page"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-[#D0D5DD] bg-white text-[#344054] transition hover:border-[#0044A1] hover:text-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </Link>
      ) : (
        <span aria-hidden="true" className="size-10" />
      )}
    </nav>
  );
}

