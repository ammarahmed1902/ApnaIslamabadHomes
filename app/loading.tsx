export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-7xl animate-pulse px-4 py-14 sm:px-6 lg:px-8" role="status" aria-label="Loading page">
      <div className="h-4 w-32 rounded bg-blue-100" />
      <div className="mt-5 h-11 max-w-xl rounded-lg bg-slate-200" />
      <div className="mt-3 h-5 max-w-2xl rounded bg-slate-100" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((item) => <div key={item} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="aspect-[4/3] bg-slate-200" /><div className="space-y-3 p-5"><div className="h-5 w-28 rounded bg-blue-100" /><div className="h-6 rounded bg-slate-200" /><div className="h-4 w-2/3 rounded bg-slate-100" /></div></div>)}
      </div>
      <span className="sr-only">Loading content…</span>
    </div>
  );
}

