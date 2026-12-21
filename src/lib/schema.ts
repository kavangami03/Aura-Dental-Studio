import type { BreadcrumbList, Dentist, WebSite, WithContext } from "schema-dts";
import { site } from "@/config/site";

/** Typed JSON-LD builders (schema-dts). Render with <JsonLd data={…} />. */
export function dentistSchema(): WithContext<Dentist> {
  const l = site.location;
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${site.url}/#practice`,
    name: site.name,
    url: site.url,
    telephone: "+1-215-357-1306",
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: l.street,
      addressLocality: l.city,
      addressRegion: l.region,
      postalCode: l.postalCode,
      addressCountry: l.country,
    },
    // Add logo, image, geo and openingHoursSpecification once the practice confirms them.
  };
}

export function websiteSchema(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { "@id": `${site.url}/#practice` },
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
