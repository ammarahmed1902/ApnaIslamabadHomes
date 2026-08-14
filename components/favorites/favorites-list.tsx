"use client";

import Link from "next/link";
import { Heart, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { PropertyCard } from "@/components/property/property-card";
import { properties } from "@/lib/data";

export function FavoritesList() {
  const [ids, setIds] = useState<string[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/favorites")
      .then(async (response) => {
        const payload = (await response.json()) as { favorites?: { id?: string; propertyId?: string }[]; propertyIds?: string[]; error?: string };
        if (!response.ok) throw new Error(payload.error ?? "Unable to load favorites.");
        const next = payload.propertyIds ?? payload.favorites?.map((item) => item.propertyId ?? item.id ?? "").filter(Boolean) ?? [];
        if (active) setIds(next);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Unable to load favorites.");
      });
    return () => { active = false; };
  }, []);

  if (error) return <p className="rounded-xl bg-rose-50 p-4 text-sm font-semibold text-rose-700" role="alert">{error}</p>;
  if (ids === null) return <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600" role="status"><Loader2 className="size-4 animate-spin" />Loading saved properties…</p>;
  const matches = properties.filter((property) => ids.includes(property.id));
  if (!matches.length) return <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center"><Heart className="mx-auto size-8 text-[#0044A1]" /><h2 className="mt-4 text-xl font-extrabold text-[#001B50]">No saved properties yet</h2><p className="mt-2 text-sm text-slate-500">Save a managed property to build a shortlist tied to your signed-in account.</p><Link href="/properties" className="mt-5 inline-flex rounded-lg bg-[#0044A1] px-5 py-3 text-sm font-bold text-white">Browse properties</Link></div>;
  return <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{matches.map((property) => <PropertyCard key={property.id} property={property} />)}</div>;
}
