import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { servicePillars } from "@/lib/service-pillars";
import { pageLastModified } from "@/lib/seo";

/* The public English pages, including each service page. Translated pages (including noindex /hi/about) are excluded
   from the sitemap while the language selector is hidden. Each page carries the date its content last changed
   (lib/seo.ts), so search engines know what to re-crawl. */
export default function sitemap(): MetadataRoute.Sitemap {
  const excludedPaths = new Set(["/hi/about"]);
  const allPages: {
    path: string;
    priority: number;
    lastModified: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1, lastModified: pageLastModified["/"], changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, lastModified: pageLastModified["/services"], changeFrequency: "weekly" },
    ...servicePillars.map(({ slug }) => ({
      path: `/services/${slug}`,
      priority: 0.85,
      lastModified: pageLastModified["/services/*"],
      changeFrequency: "monthly" as const,
    })),
    { path: "/about", priority: 0.8, lastModified: pageLastModified["/about"], changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, lastModified: pageLastModified["/contact"], changeFrequency: "monthly" },
    { path: "/work", priority: 0.75, lastModified: pageLastModified["/work"], changeFrequency: "weekly" },
    { path: "/privacy", priority: 0.3, lastModified: pageLastModified["/privacy"], changeFrequency: "yearly" },
  ];
  const pages = allPages.filter(({ path }) => !excludedPaths.has(path));
  return pages.map(({ path, priority, lastModified, changeFrequency }) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
