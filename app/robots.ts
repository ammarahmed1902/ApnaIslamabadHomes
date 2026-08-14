import type { MetadataRoute } from "next";
import { siteSettings } from "@/lib/site-settings";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/api/",
          "/favorites/",
          "/account/",
          "/signin-with-chatgpt",
          "/signout-with-chatgpt",
          "/callback",
        ],
      },
    ],
    sitemap: `${siteSettings.domain}/sitemap.xml`,
    host: siteSettings.domain,
  };
}
