import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * The site's public address. Set NEXT_PUBLIC_SITE_URL once you own a domain.
 * On Vercel it falls back to your free .vercel.app address by itself.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

export function pageMetadata(o: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  return {
    title: o.absoluteTitle ? { absolute: o.title } : o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: o.title,
      description: o.description,
      url: o.path,
      locale: "en_GB",
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description },
  };
}
