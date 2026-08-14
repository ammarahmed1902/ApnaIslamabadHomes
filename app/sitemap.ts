import type { MetadataRoute } from "next";
import { agents, blogPosts, locations, projects, properties } from "@/lib/data";
import { siteSettings } from "@/lib/site-settings";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/buy", "/rent", "/properties", "/projects", "/agents", "/islamabad", "/about", "/blog", "/contact", "/list-your-property", "/privacy", "/terms"];
  const now = new Date();

  return [
    ...staticRoutes.map((path) => ({ url: `${siteSettings.domain}${path}`, lastModified: now, changeFrequency: path === "" ? "daily" as const : "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...properties.filter((property) => property.status === "PUBLISHED").map((property) => ({ url: `${siteSettings.domain}/property/${property.slug}`, lastModified: new Date(property.publishedAt), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...projects.map((project) => ({ url: `${siteSettings.domain}/projects/${project.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...agents.map((agent) => ({ url: `${siteSettings.domain}/agents/${agent.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...locations.map((location) => ({ url: `${siteSettings.domain}/islamabad/${location.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.75 })),
    ...blogPosts.map((post) => ({ url: `${siteSettings.domain}/blog/${post.slug}`, lastModified: new Date(post.publishedAt), changeFrequency: "monthly" as const, priority: 0.65 })),
  ];
}
