import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { entries } from "@/content/site-map";

/** Home plus every page from the client's sitemap (src/content/site-map.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap = [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
  return home.concat(
    entries.map((e) => ({
      url: `${site.url}/${e.slug}`,
      changeFrequency: "monthly" as const,
      priority: e.kind === "treatment" ? 0.8 : 0.6,
    })),
  );
}
