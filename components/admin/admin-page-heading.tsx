export function AdminPageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0044A1]">{eyebrow}</p><h1 className="mt-2 text-3xl font-extrabold text-[#001B50]">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p></div>;
}

export function AdminEmptyState({ title, description }: { title: string; description: string }) {
  return <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center"><h2 className="text-xl font-extrabold text-[#001B50]">{title}</h2><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">{description}</p></div>;
}

