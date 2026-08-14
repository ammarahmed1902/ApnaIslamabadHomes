import Link from "next/link";
import { Clock3, Globe2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { locations } from "@/lib/data";
import { siteSettings } from "@/lib/site-settings";
import { BrandMark } from "./site-header";

const footerLinks = {
  Explore: [
    ["Properties for sale", "/buy"],
    ["Properties for rent", "/rent"],
    ["New projects", "/projects"],
    ["Verified agents", "/agents"],
  ],
  Company: [
    ["About us", "/about"],
    ["Real estate insights", "/blog"],
    ["Contact", "/contact"],
    ["List your property", "/list-your-property"],
  ],
  Categories: [
    ["Houses", "/properties?type=HOUSE"],
    ["Apartments", "/properties?type=APARTMENT"],
    ["Plots", "/properties?type=PLOT"],
    ["Commercial", "/properties?type=OFFICE"],
  ],
} as const;

export function SiteFooter() {
  const socials = [
    [siteSettings.socials.facebook, "Facebook"],
    [siteSettings.socials.instagram, "Instagram"],
    [siteSettings.socials.linkedin, "LinkedIn"],
    [siteSettings.socials.youtube, "YouTube"],
  ] as const;

  return (
    <footer className="border-t border-slate-200 bg-white text-[#001B50]">
      <div className="border-b border-slate-200">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6D13]">The considered property brief</p>
            <h2 className="mt-3 max-w-xl text-2xl font-extrabold tracking-tight text-[#001B50] sm:text-3xl">Useful Islamabad market guidance, without the noise.</h2>
          </div>
          <NewsletterForm tone="light" inputId="footer-email" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <BrandMark inverse />
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
              Verified listings, local perspective, and responsive guidance for people making property decisions in Islamabad.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              {siteSettings.officeAddress ? (
                <a className="flex items-start gap-3 hover:text-[#0044A1]" href={siteSettings.mapUrl} target="_blank" rel="noreferrer"><MapPin className="mt-0.5 size-4 shrink-0 text-[#0044A1]" aria-hidden="true" />{siteSettings.officeAddress}</a>
              ) : null}
              {siteSettings.phone ? (
                <a className="flex items-center gap-3 hover:text-[#0044A1]" href={siteSettings.phoneHref}><Phone className="size-4 text-[#0044A1]" aria-hidden="true" />{siteSettings.phone}</a>
              ) : null}
              {siteSettings.email ? (
                <a className="flex items-center gap-3 hover:text-[#0044A1]" href={`mailto:${siteSettings.email}`}><Mail className="size-4 text-[#0044A1]" aria-hidden="true" />{siteSettings.email}</a>
              ) : (
                <Link className="inline-flex items-center gap-3 hover:text-[#0044A1]" href="/contact"><Mail className="size-4 text-[#0044A1]" aria-hidden="true" />Send a secure enquiry</Link>
              )}
              <a className="flex items-center gap-3 hover:text-emerald-700" href={siteSettings.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle className="size-4 text-emerald-600" aria-hidden="true" />WhatsApp our property team</a>
              <p className="flex items-center gap-3"><Clock3 className="size-4 text-[#0044A1]" aria-hidden="true" />{siteSettings.officeHours}</p>
            </div>
            <div className="mt-7 flex gap-2">
              {socials.filter(([href]) => href).map(([href, label]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-lg border border-slate-200 text-[#0044A1] transition hover:border-[#0044A1]/30 hover:bg-blue-50">
                  <Globe2 className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="text-sm font-bold text-[#001B50]">{heading}</h3>
                <ul className="mt-4 space-y-3">
                  {links.map(([label, href]) => (
                    <li key={href}><Link className="text-sm text-slate-600 transition hover:text-[#0044A1]" href={href}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-sm font-bold text-[#001B50]">Popular locations</h3>
              <ul className="mt-4 space-y-3">
                {locations.slice(0, 4).map((location) => (
                  <li key={location.slug}><Link className="text-sm text-slate-600 transition hover:text-[#0044A1]" href={`/islamabad/${location.slug}`}>{location.name}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Apna Islamabad Homes. All rights reserved.</p>
          <div className="flex gap-5"><Link className="hover:text-[#0044A1]" href="/privacy">Privacy Policy</Link><Link className="hover:text-[#0044A1]" href="/terms">Terms</Link><a className="hover:text-[#0044A1]" href="https://commons.wikimedia.org/wiki/File:Faisal_Mosque_Front_Sunset.jpg" target="_blank" rel="noreferrer">Islamabad image credit</a></div>
        </div>
      </div>
    </footer>
  );
}
