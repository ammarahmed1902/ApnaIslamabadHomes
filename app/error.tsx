"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-rose-50 text-rose-700"><AlertTriangle className="size-7" aria-hidden="true" /></span>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#001B50]">This page could not be loaded.</h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">Your information is still safe. Try the page again, or return home and continue from there.</p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row"><button type="button" onClick={reset} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-5 text-sm font-bold text-white"><RefreshCw className="size-4" aria-hidden="true" />Try again</button><Link href="/" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-bold text-slate-700">Return home</Link></div>
    </section>
  );
}

