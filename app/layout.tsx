import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import { siteSettings } from "@/lib/site-settings";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? siteSettings.domain),
  title: {
    default: "Apna Islamabad Homes | Trusted Islamabad Property",
    template: "%s | Apna Islamabad Homes",
  },
  description: siteSettings.description,
  applicationName: siteSettings.name,
  icons: {
    icon: [{ url: "/apna-islamabad-homes-logo.svg", type: "image/svg+xml" }],
    shortcut: "/apna-islamabad-homes-logo.svg",
    apple: "/apna-islamabad-homes-logo.svg",
  },
  keywords: ["Islamabad property", "homes for sale Islamabad", "Islamabad rent", "property projects Islamabad"],
  authors: [{ name: siteSettings.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: siteSettings.name,
    title: "Apna Islamabad Homes",
    description: siteSettings.description,
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Apna Islamabad Homes — find the right property and decide with confidence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apna Islamabad Homes",
    description: siteSettings.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#001B50",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PK">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <OrganizationJsonLd />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
