import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";
import { SPRINT_DETAILS, CASE_FILE_DETAILS } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/sprints`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE_URL}/start`, lastModified: now, changeFrequency: "yearly", priority: 0.9 },
  ];

  const sprintRoutes: MetadataRoute.Sitemap = Object.keys(SPRINT_DETAILS).map((slug) => ({
    url: `${BASE_URL}/sprints/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const workRoutes: MetadataRoute.Sitemap = Object.keys(CASE_FILE_DETAILS).map((slug) => ({
    url: `${BASE_URL}/work/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...sprintRoutes, ...workRoutes];
}
