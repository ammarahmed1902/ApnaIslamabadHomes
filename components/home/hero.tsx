import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPinned, Search, ShieldCheck } from "lucide-react";
import { locations } from "@/lib/data";

const heroImage = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Faisal_Mosque_Front_Sunset.jpg/1920px-Faisal_Mosque_Front_Sunset.jpg";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#001B50] text-white">
      <div className="absolute inset-0 -z-20">
        <Image
          src={heroImage}
          alt="Faisal Mosque in Islamabad at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,19,58,0.98)_0%,rgba(0,27,80,0.9)_45%,rgba(0,27,80,0.34)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,27,80,0.56),transparent_55%)]" />

      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-50 backdrop-blur-sm">
            <MapPinned className="size-4 text-[#EBCB85]" aria-hidden="true" /> Islamabad property, understood locally
          </p>
          <h1 className="mt-6 max-w-3xl text-balance text-[2.55rem] font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.55rem]">
            Find the right property. Make the decision with confidence.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-blue-50/85 sm:text-lg sm:leading-8">
            Verified Islamabad listings, premium projects, and considered guidance for buyers, tenants, owners, and investors.
          </p>
        </div>

        <form action="/properties" className="mt-9 max-w-5xl rounded-2xl border border-white/15 bg-white p-3 shadow-[0_24px_70px_rgba(0,0,0,0.24)] sm:p-4" aria-label="Search properties">
          <fieldset className="mb-3 flex gap-1 rounded-lg bg-[#EAF2FF] p-1 sm:w-fit">
            <legend className="sr-only">Property purpose</legend>
            <label className="flex-1 cursor-pointer sm:flex-none">
              <input className="peer sr-only" type="radio" name="purpose" value="SALE" defaultChecked />
              <span className="block rounded-md px-6 py-2.5 text-center text-sm font-extrabold text-slate-600 transition peer-checked:bg-[#0044A1] peer-checked:text-white">Buy</span>
            </label>
            <label className="flex-1 cursor-pointer sm:flex-none">
              <input className="peer sr-only" type="radio" name="purpose" value="RENT" />
              <span className="block rounded-md px-6 py-2.5 text-center text-sm font-extrabold text-slate-600 transition peer-checked:bg-[#0044A1] peer-checked:text-white">Rent</span>
            </label>
          </fieldset>
          <div className="grid gap-2 md:grid-cols-[1.15fr_1fr_1fr_auto]">
            <label className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Location</span>
              <select name="location" defaultValue="" className="mt-1 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none">
                <option value="">All Islamabad</option>
                {locations.map((location) => <option key={location.slug} value={location.name}>{location.name}</option>)}
                <option value="F-11">F-11</option>
                <option value="Gulberg Greens">Gulberg Greens</option>
                <option value="Blue Area">Blue Area</option>
              </select>
            </label>
            <label className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Property type</span>
              <select name="type" defaultValue="" className="mt-1 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none">
                <option value="">Any type</option>
                <option value="HOUSE">House</option>
                <option value="APARTMENT">Apartment</option>
                <option value="PLOT">Plot</option>
                <option value="OFFICE">Office</option>
                <option value="SHOP">Shop</option>
              </select>
            </label>
            <label className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Maximum price</span>
              <select name="maxPrice" defaultValue="" className="mt-1 w-full bg-transparent text-sm font-semibold text-[#101828] outline-none">
                <option value="">Any budget</option>
                <option value="25000000">PKR 2.5 Crore</option>
                <option value="50000000">PKR 5 Crore</option>
                <option value="100000000">PKR 10 Crore</option>
                <option value="150000000">PKR 15 Crore</option>
              </select>
            </label>
            <button type="submit" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-6 text-sm font-extrabold text-white transition hover:bg-[#003785] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]">
              <Search className="size-5" aria-hidden="true" /> Search properties
            </button>
          </div>
        </form>

        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-blue-50/90">
          <span className="inline-flex items-center gap-2"><BadgeCheck className="size-4 text-[#EBCB85]" aria-hidden="true" /> Verified listing checks</span>
          <span className="inline-flex items-center gap-2"><MapPinned className="size-4 text-[#EBCB85]" aria-hidden="true" /> Islamabad-focused team</span>
          <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-[#EBCB85]" aria-hidden="true" /> Clear, documented follow-up</span>
        </div>
        <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-blue-100">
          How we support your search <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
