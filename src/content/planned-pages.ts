/**
 * Menu pages copied from the client's reference sitemap (mathesondentistry.com) that do not have
 * written content yet. Each one renders a short "page in preparation" placeholder (noindex, left
 * out of sitemap.xml) so every menu link works. When the client supplies the copy, move the page
 * into pages.ts + site-map.ts entries and delete it here.
 *
 * Left out on purpose (other companies' product names or reference-site-only pages, to confirm
 * with the client first): TeethXpress®, Ultratooth, CandidPro, WaveOne, Robotic Precision,
 * Special Offers, Find a Dentist, "Dentist in San Tan Valley, AZ".
 */
export type PlannedPage = { slug: string; label: string };

export const plannedPages: PlannedPage[] = [
];

export const getPlanned = (slug: string) => plannedPages.find((p) => p.slug === slug);
