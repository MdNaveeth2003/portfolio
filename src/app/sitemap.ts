import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...getProjects().map((p) => `/projects/${p.slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
