export const siteSettings = {
  name: "Apna Islamabad Homes",
  shortName: "AIH",
  domain: "https://apnaislamabadhomes.com",
  description:
    "Verified Islamabad properties, considered investment guidance, and a clearer way to buy, rent, and list real estate.",
  officeAddress: process.env.NEXT_PUBLIC_OFFICE_ADDRESS ?? "",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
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

