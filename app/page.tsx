import type { Metadata } from "next";
import { HomePageContent } from "@/components/home/home-sections";

export const metadata: Metadata = {
  title: "Trusted Islamabad Property",
  description: "Explore verified Islamabad homes, rentals, commercial property, and reviewed projects with local guidance from Apna Islamabad Homes.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomePageContent />;
}
