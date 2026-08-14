"use client";

import Link from "next/link";
import { CheckCircle2, Loader2, Save } from "lucide-react";
import { useState } from "react";

export function AdminPropertyForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    setStatus("loading");
    setMessage("");
    const optional = (name: string) => String(formData.get(name) ?? "").trim() || undefined;
    const number = (name: string) => {
      const value = optional(name);
      return value === undefined ? undefined : Number(value);
    };
    const payload = {
      title: String(formData.get("title") ?? "").trim(),
      slug: String(formData.get("slug") ?? "").trim(),
      propertyCode: optional("propertyCode"),
      shortDescription: optional("shortDescription"),
      description: String(formData.get("description") ?? "").trim(),
      purpose: formData.get("purpose"),
      propertyType: formData.get("propertyType"),
      status: formData.get("status"),
      price: Number(formData.get("price")),
      currency: "PKR",
      bedrooms: number("bedrooms") ?? null,
      bathrooms: number("bathrooms") ?? null,
      area: Number(formData.get("area")),
      areaUnit: formData.get("areaUnit"),
      city: String(formData.get("city") ?? "Islamabad"),
      location: String(formData.get("location") ?? "").trim(),
      sector: optional("sector"),
      address: optional("address"),
      furnishingStatus: optional("furnishingStatus"),
      yearBuilt: number("yearBuilt") ?? null,
      featured: formData.get("featured") === "on",
      verified: formData.get("verified") === "on",
      premium: formData.get("premium") === "on",
      agentId: null,
      projectId: null,
      features: String(formData.get("features") ?? "").split(",").map((value) => value.trim()).filter(Boolean),
      amenities: String(formData.get("amenities") ?? "").split(",").map((value) => value.trim()).filter(Boolean),
      mediaIds: [],
      seoTitle: optional("seoTitle"),
      seoDescription: optional("seoDescription"),
    };

    try {
      const response = await fetch("/api/admin/properties", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const result = (await response.json()) as { property?: { id: string; propertyCode: string }; error?: string; message?: string };
      if (!response.ok) throw new Error(result.error ?? result.message ?? "The property could not be saved.");
      setStatus("success");
      setMessage(`Property ${result.property?.propertyCode ?? "record"} was created.`);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The property could not be saved.");
    }
  }

  if (status === "success") return <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7"><CheckCircle2 className="size-7 text-emerald-700" /><h2 className="mt-3 text-xl font-extrabold text-[#001B50]">Property created</h2><p className="mt-2 text-sm text-slate-600">{message}</p><Link href="/admin/properties" className="mt-5 inline-flex rounded-lg bg-[#0044A1] px-5 py-3 text-sm font-bold text-white">Back to properties</Link></div>;
  const input = "mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#0044A1] focus:ring-2 focus:ring-blue-100";
  return (
    <form action={submit} className="space-y-6">
      <AdminSection title="Basic information"><div className="grid gap-4 sm:grid-cols-2"><Field label="Title"><input required name="title" className={input} /></Field><Field label="URL slug"><input required name="slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" className={input} placeholder="lowercase-property-slug" /></Field><Field label="Property code" hint="Generated when left blank"><input name="propertyCode" className={input} /></Field><Field label="Status"><select name="status" className={input} defaultValue="DRAFT"><option>DRAFT</option><option>PUBLISHED</option><option>UNDER_OFFER</option><option>SOLD</option><option>RENTED</option><option>ARCHIVED</option></select></Field><div className="sm:col-span-2"><Field label="Short description"><input name="shortDescription" className={input} maxLength={320} /></Field></div></div></AdminSection>
      <AdminSection title="Pricing"><div className="grid gap-4 sm:grid-cols-3"><Field label="Purpose"><select name="purpose" className={input}><option value="SALE">Sale</option><option value="RENT">Rent</option></select></Field><Field label="Property type"><select name="propertyType" className={input}>{["HOUSE","APARTMENT","FLAT","PLOT","COMMERCIAL","OFFICE","SHOP","FARMHOUSE","PENTHOUSE","VILLA","WAREHOUSE","OTHER"].map((value) => <option key={value}>{value}</option>)}</select></Field><Field label="Price in PKR"><input required name="price" type="number" min="1" className={input} /></Field></div></AdminSection>
      <AdminSection title="Location"><div className="grid gap-4 sm:grid-cols-2"><Field label="City"><input name="city" className={input} defaultValue="Islamabad" /></Field><Field label="Location"><input required name="location" className={input} placeholder="F-11" /></Field><Field label="Sector / phase"><input name="sector" className={input} /></Field><Field label="Address"><input name="address" className={input} /></Field></div></AdminSection>
      <AdminSection title="Property specifications"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Field label="Bedrooms"><input name="bedrooms" type="number" min="0" className={input} /></Field><Field label="Bathrooms"><input name="bathrooms" type="number" min="0" className={input} /></Field><Field label="Area"><input required name="area" type="number" min="0.1" step="0.1" className={input} /></Field><Field label="Area unit"><select name="areaUnit" className={input}><option>MARLA</option><option>KANAL</option><option>SQUARE_FEET</option><option>SQUARE_YARDS</option><option>SQUARE_METERS</option></select></Field><Field label="Furnishing"><select name="furnishingStatus" className={input}><option value="">Not specified</option><option>FURNISHED</option><option>SEMI_FURNISHED</option><option>UNFURNISHED</option></select></Field><Field label="Year built"><input name="yearBuilt" type="number" min="1800" max="2200" className={input} /></Field></div></AdminSection>
      <AdminSection title="Description and amenities"><div className="space-y-4"><Field label="Full description"><textarea required name="description" minLength={30} className={`${input} min-h-40 py-3`} /></Field><Field label="Features" hint="Comma-separated"><input name="features" className={input} /></Field><Field label="Amenities" hint="Comma-separated"><input name="amenities" className={input} /></Field></div></AdminSection>
      <AdminSection title="SEO and publishing"><div className="grid gap-4 sm:grid-cols-2"><Field label="SEO title"><input name="seoTitle" maxLength={70} className={input} /></Field><Field label="SEO description"><input name="seoDescription" maxLength={180} className={input} /></Field></div><div className="mt-5 flex flex-wrap gap-5">{[["featured","Featured"],["verified","Verified"],["premium","Premium"]].map(([name,label]) => <label key={name} className="flex items-center gap-2 text-sm font-bold text-slate-700"><input name={name} type="checkbox" className="size-4 accent-[#0044A1]" />{label}</label>)}</div></AdminSection>
      {message ? <p className="rounded-lg bg-rose-50 p-3 text-sm font-semibold text-rose-700" role="alert">{message}</p> : null}
      <button type="submit" disabled={status === "loading"} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#0044A1] px-6 text-sm font-extrabold text-white disabled:opacity-70">{status === "loading" ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}{status === "loading" ? "Saving…" : "Create property"}</button>
    </form>
  );
}

function AdminSection({ title, children }: { title: string; children: React.ReactNode }) { return <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"><h2 className="mb-5 text-lg font-extrabold text-[#001B50]">{title}</h2>{children}</section>; }
function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) { return <label className="block text-sm font-bold text-slate-800">{label}{hint ? <span className="ml-2 text-xs font-normal text-slate-500">{hint}</span> : null}{children}</label>; }
