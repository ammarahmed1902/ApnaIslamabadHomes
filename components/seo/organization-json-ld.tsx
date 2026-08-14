import { siteSettings } from "@/lib/site-settings";

export function OrganizationJsonLd() {
  const sameAs = Object.values(siteSettings.socials).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: siteSettings.name,
    url: siteSettings.domain,
    description: siteSettings.description,
    areaServed: {
      "@type": "City",
      name: "Islamabad",
      addressCountry: "PK",
    },
    ...(siteSettings.phone ? { telephone: siteSettings.phone } : {}),
    ...(siteSettings.email ? { email: siteSettings.email } : {}),
    openingHours: siteSettings.openingHoursStructured,
    hasMap: siteSettings.mapUrl,
    ...(siteSettings.officeAddress
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: siteSettings.officeAddress,
            addressLocality: "Islamabad",
            addressCountry: "PK",
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
