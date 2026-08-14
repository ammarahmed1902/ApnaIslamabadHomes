"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { primaryNavigation, siteSettings } from "@/lib/site-settings";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const backgroundRegions = [
      document.getElementById("main-content"),
      document.querySelector<HTMLElement>("footer"),
    ].filter((region): region is HTMLElement => Boolean(region));
    const existingInertState = backgroundRegions.map((region) => region.hasAttribute("inert"));

    document.body.style.overflow = "hidden";
    backgroundRegions.forEach((region) => region.setAttribute("inert", ""));

    const panel = mobileNavigationRef.current;
    const menuButton = menuButtonRef.current;
    const firstLink = panel?.querySelector<HTMLElement>("a[href]");
    const focusFrame = requestAnimationFrame(() => firstLink?.focus());

    function getFocusableElements() {
      const panelElements = Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
      return menuButton ? [menuButton, ...panelElements] : panelElements;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      backgroundRegions.forEach((region, index) => {
        if (!existingInertState[index]) region.removeAttribute("inert");
      });
      requestAnimationFrame(() => menuButton?.focus());
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "border-slate-200 shadow-[0_8px_30px_rgba(0,27,80,0.08)]" : "border-slate-100"
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandMark />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                isActive(pathname, item.href)
                  ? "bg-blue-50 text-[#0044A1]"
                  : "text-slate-700 hover:bg-slate-50 hover:text-[#0044A1]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/list-your-property"
          className="hidden rounded-lg bg-[#0044A1] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#003785] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1] lg:inline-flex"
        >
          List Your Property
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-lg border border-slate-200 text-[#001B50] hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1] lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div
          ref={mobileNavigationRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-navigation-title"
          className="fixed inset-x-0 top-[77px] h-[calc(100dvh-77px)] overflow-y-auto bg-white lg:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6" aria-label="Mobile navigation">
            <h2 id="mobile-navigation-title" className="sr-only">Site menu</h2>
            {primaryNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3.5 text-base font-semibold ${
                  isActive(pathname, item.href)
                    ? "bg-blue-50 text-[#0044A1]"
                    : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/list-your-property"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-lg bg-[#0044A1] px-5 py-4 text-center font-bold text-white"
            >
              List Your Property
            </Link>
            <div className="mt-6 border-t border-slate-200 pt-6">
              {siteSettings.phone ? (
                <a className="flex items-center gap-3 font-semibold text-[#001B50]" href={siteSettings.phoneHref}>
                  <Phone className="size-5 text-[#0044A1]" aria-hidden="true" />
                  {siteSettings.phone}
                </a>
              ) : (
                <Link className="font-semibold text-[#0044A1]" href="/contact">
                  Speak with our property team
                </Link>
              )}
              <a className="mt-4 flex items-center gap-3 font-semibold text-emerald-700" href={siteSettings.whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle className="size-5 text-emerald-600" aria-hidden="true" />
                WhatsApp our property team
              </a>
              <p className="mt-2 text-sm leading-6 text-slate-500">Advice for buying, renting, selling, and investing in Islamabad.</p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  if (!inverse) {
    return (
      <Link
        href="/"
        className="relative block h-[62px] w-[126px] shrink-0 overflow-hidden rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
        aria-label="Apna Islamabad Homes — home"
      >
        <Image
          src="/apna-islamabad-homes-logo.svg"
          alt="Apna Islamabad Homes"
          width={1254}
          height={1254}
          priority
          unoptimized
          className="absolute left-0 top-[-30px] h-[126px] w-[126px] max-w-none"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="relative block h-24 w-40 shrink-0 overflow-hidden transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044A1]"
      aria-label="Apna Islamabad Homes — home"
    >
      <Image
        src="/apna-islamabad-homes-logo.svg"
        alt="Apna Islamabad Homes"
        width={1254}
        height={1254}
        unoptimized
        className="absolute left-0 top-[-31px] h-40 w-40 max-w-none"
      />
    </Link>
  );
}
