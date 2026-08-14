import { siteSettings } from "./site-settings";
import type { Property } from "./domain";

export function propertyWhatsAppUrl(property: Property, origin: string): string | null {
  const number = siteSettings.whatsapp.replace(/\D/g, "");
  if (!number) return null;

  const message = [
    `Hello ${siteSettings.name},`,
    "",
    "I am interested in:",
    property.title,
    `Property ID: ${property.propertyId}`,
    `Property Link: ${origin}/property/${property.slug}`,
  ].join("\n");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

