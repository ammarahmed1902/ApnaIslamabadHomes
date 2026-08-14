export type PropertyPurpose = "SALE" | "RENT";

export type PropertyType =
  | "HOUSE"
  | "APARTMENT"
  | "FLAT"
  | "PLOT"
  | "COMMERCIAL"
  | "OFFICE"
  | "SHOP"
  | "FARMHOUSE"
  | "PENTHOUSE"
  | "VILLA"
  | "WAREHOUSE"
  | "OTHER";

export type AreaUnit =
  | "MARLA"
  | "KANAL"
  | "SQUARE_FEET"
  | "SQUARE_YARDS"
  | "SQUARE_METERS";

export type PropertyStatus =
  | "DRAFT"
  | "PUBLISHED"
  | "SOLD"
  | "RENTED"
  | "UNDER_OFFER"
  | "ARCHIVED";

export interface Property {
  id: string;
  propertyId: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  purpose: PropertyPurpose;
  type: PropertyType;
  status: PropertyStatus;
  price: number;
  currency: "PKR";
  bedrooms?: number;
  bathrooms?: number;
  area: number;
  areaUnit: AreaUnit;
  city: "Islamabad" | "Rawalpindi";
  sector: string;
  location: string;
  address: string;
  latitude?: number;
  longitude?: number;
  featured: boolean;
  verified: boolean;
  premium: boolean;
  furnishingStatus: "FURNISHED" | "SEMI_FURNISHED" | "UNFURNISHED";
  yearBuilt?: number;
  image: string;
  gallery: string[];
  features: string[];
  amenities: string[];
  agentSlug: string;
  publishedAt: string;
}

export interface Agent {
  id: string;
  slug: string;
  name: string;
  designation: string;
  image: string;
  bio: string;
  experienceYears: number;
  specializations: string[];
  verified: boolean;
  languages: string[];
}

export interface ProjectUnit {
  title: string;
  type: string;
  area: string;
  priceFrom: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  developer: string;
  location: string;
  city: "Islamabad" | "Rawalpindi";
  status: "PRE_LAUNCH" | "ONGOING" | "COMPLETED";
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  featured: boolean;
  verified: boolean;
  amenities: string[];
  units: ProjectUnit[];
  paymentPlan: string[];
}

export interface LocationGuide {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: string;
  image: string;
  publishedAt: string;
  readingTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  initials: string;
}

