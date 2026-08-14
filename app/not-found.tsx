import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[62vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-[#0044A1]">404 · Not found</p>
      <h1 className="mt-4 text-balance text-4xl font-extrabold tracking-[-0.04em] text-[#001B50] sm:text-5xl">That property or page is no longer here.</h1>
      <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">It may have been removed, archived, or moved. Browse current properties or return to the homepage.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/properties" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-5 text-sm font-bold text-white"><Search className="size-4" aria-hidden="true" />View current properties</Link><Link href="/" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-bold text-slate-700"><Home className="size-4" aria-hidden="true" />Home <ArrowRight className="size-4" aria-hidden="true" /></Link></div>
    </section>
  );
}

