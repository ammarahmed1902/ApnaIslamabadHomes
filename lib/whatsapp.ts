import { siteSettings } from "./site-settings";
import type { Property } from "./domain";

export function createWhatsAppUrl(message = siteSettings.whatsappMessage): string | null {
  const number = siteSettings.whatsapp.replace(/\D/g, "");
  if (!number) return null;

  return `https://api.whatsapp.com/send?phone=${number}&text=${encodeURIComponent(message)}`;
}

export function propertyWhatsAppUrl(property: Property, origin: string): string | null {
  const message = [
    siteSettings.whatsappMessage.trimEnd(),
    "",
    "I am interested in:",
    property.title,
    `Property ID: ${property.propertyId}`,
    `Property Link: ${origin}/property/${property.slug}`,
  ].join("\n");

  return createWhatsAppUrl(message);
}
