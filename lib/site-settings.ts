const officeAddress =
  process.env.NEXT_PUBLIC_OFFICE_ADDRESS?.trim() ||
  "World Trade Center, DHA Phase 2, Islamabad, Pakistan";
const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() || "+92 330 2748777";
const email =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
  "info@apnaislamabadhomes.com";
const officeHours =
  process.env.NEXT_PUBLIC_OFFICE_HOURS?.trim() || "Mon–Sat · 9 AM – 7 PM";
const mapQuery = encodeURIComponent(officeAddress);

export const siteSettings = {
  name: "Apna Islamabad Homes",
  shortName: "AIH",
  domain: "https://apnaislamabadhomes.com",
  description:
    "Verified Islamabad properties, considered investment guidance, and a clearer way to buy, rent, and list real estate.",
  officeAddress,
  officeHours,
  openingHoursStructured: "Mo-Sa 09:00-19:00",
  phone,
  phoneHref: `tel:${phone.replace(/[^+\d]/g, "")}`,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  email,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
  socials: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "",
  },
} as const;

export const primaryNavigation = [
  { href: "/", label: "Home" },
  { href: "/buy", label: "Buy" },
  { href: "/rent", label: "Rent" },
  { href: "/projects", label: "Projects" },
  { href: "/agents", label: "Agents" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
