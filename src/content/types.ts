/** One page of copy, as extracted from the client's prototype (see pages.ts). */
export type PageContent = {
  slug: string;
  /** <title> without the " | Aura Family & Implant Dentistry" suffix (the layout template adds it). */
  metaTitle: string;
  metaDescription: string;
  /** Breadcrumb / short label. */
  crumb: string;
  h1: string;
  lead: string;
  intro: { eyebrow: string; title: string; text: string } | null;
  topics: { title: string; body: string[] }[];
  related: { href: string; label: string }[];
  faqEyebrow: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
};
