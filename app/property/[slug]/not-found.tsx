import { Home, Search } from "lucide-react";
import Link from "next/link";

export default function PropertyNotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-[#F7F9FC] px-4 py-20">
      <div className="max-w-xl text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#EAF2FF] text-[#0044A1]">
          <Home aria-hidden="true" className="size-7" />
        </span>
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-[#0044A1]">Listing unavailable</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#001B50]">This property is no longer available</h1>
        <p className="mt-4 leading-7 text-[#667085]">
          It may have been sold, rented, archived, or moved. Browse current listings to find a suitable alternative.
        </p>
        <Link
          href="/properties"
          className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-6 text-sm font-bold text-white transition hover:bg-[#003780] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
        >
          <Search aria-hidden="true" className="size-4" />
          Browse available properties
        </Link>
      </div>
    </main>
  );
}

