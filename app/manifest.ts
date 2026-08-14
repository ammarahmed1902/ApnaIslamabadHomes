import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Apna Islamabad Homes",
    short_name: "AIH",
    description: "Verified Islamabad property and local real-estate guidance.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F9FC",
    theme_color: "#001B50",
  };
}

