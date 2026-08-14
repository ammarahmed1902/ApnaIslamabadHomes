import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel,
  inverse = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  inverse?: boolean;
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className={`text-xs font-extrabold uppercase tracking-[0.2em] ${inverse ? "text-[#EBCB85]" : "text-[#0044A1]"}`}>{eyebrow}</p>
        <h2 className={`mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl ${inverse ? "text-white" : "text-[#001B50]"}`}>{title}</h2>
        {description ? <p className={`mt-4 max-w-xl text-base leading-7 ${inverse ? "text-blue-100/80" : "text-slate-600"}`}>{description}</p> : null}
      </div>
      {href && linkLabel ? (
        <Link href={href} className={`inline-flex shrink-0 items-center gap-2 text-sm font-bold ${inverse ? "text-white hover:text-blue-100" : "text-[#0044A1] hover:text-[#001B50]"}`}>
          {linkLabel}<ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}

