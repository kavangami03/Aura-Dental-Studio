import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { legalPages } from "@/content/legal";
import { entries } from "@/content/site-map";

/**
 * Home, the HTML site map and every finished page (src/content/site-map.ts). Placeholder pages
 * (planned-pages.ts) are noindex and stay out until their copy is written.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/site-map`, changeFrequency: "monthly", priority: 0.3 },
  ];
  return home.concat(
    entries.map((e) => ({
      url: `${site.url}/${e.slug}`,
      changeFrequency: "monthly" as const,
      priority: e.kind === "treatment" ? 0.8 : 0.6,
    })),
    site.dentists.map((d) => ({
      url: `${site.url}/meet-our-dentists/${d.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    legalPages.map((p) => ({
      url: `${site.url}/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  );
}
