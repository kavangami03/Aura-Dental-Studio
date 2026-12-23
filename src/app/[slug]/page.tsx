import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  bandCases,
  getEntry,
  getPage,
  getPlanned,
  plannedSlugs,
  sectionPhoto,
  templateSlugs,
} from "@/content/site-map";
import { site } from "@/config/site";
import { homeFaqs } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";
import { EmergencyBand } from "@/components/home/emergency-band";
import { CtaVisit } from "@/components/page/cta-visit";
import { FaqSection } from "@/components/page/faq-section";
import { PageHero } from "@/components/page/page-hero";
import { PlannedPage } from "@/components/page/planned-page";
import { RelatedLinks } from "@/components/page/related-links";
import { ResultsBand } from "@/components/page/results-band";
import { TopicList } from "@/components/page/topic-list";
import { ServicesIndex } from "@/components/sections/services-index";

/** Every page here is built from its slug, so there is no shared shell to prefetch: each page
 * is prerendered on its own (generateStaticParams) and navigations fetch that page. */
export const instant = false;

export function generateStaticParams() {
  return [...templateSlugs, ...plannedSlugs].map((slug) => ({ slug }));
}

const notFoundMeta: Metadata = { title: "Page not found", robots: { index: false } };

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const planned = getPlanned(slug);
  if (planned) {
    // Placeholder until the client sends the copy: kept out of search results.
    return pageMetadata({
      title: `${planned.label} in Feasterville, PA`,
      description: `${planned.label} at ${site.name} in Feasterville, PA. Call ${site.contact.phone} with questions.`,
      path: `/${slug}`,
      noindex: true,
    });
  }
  const page = getPage(slug);
  // Unknown slug: the page itself calls notFound() (real 404); here only the not-found title.
  if (!page || !templateSlugs.includes(slug)) return notFoundMeta;
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${slug}`,
  });
}

/** Shared template for every treatment and information page from the client's sitemap. */
/** Each menu has its own topic layout (see TopicList). */
const variants: Partial<Record<string, "guide" | "cards" | "editorial" | "board">> = {
  implants: "guide",
  general: "cards",
  cosmetic: "cards",
  about: "editorial",
  patients: "board",
};

export default async function ContentPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const planned = getPlanned(slug);
  if (planned) {
    return (
      <PlannedPage page={planned} faqs={slug === "dental-services-faq" ? homeFaqs : undefined} />
    );
  }
  const entry = getEntry(slug);
  const page = getPage(slug);
  if (!entry || !page || !templateSlugs.includes(slug)) notFound();

  const cases = bandCases(entry);
  const showFaq = entry.kind === "treatment";
  const jumps = [
    { href: "#overview", label: page.intro ? "Overview" : "What to expect" },
    ...(cases.length ? [{ href: "#results", label: "Real results" }] : []),
    ...(showFaq ? [{ href: "#faq", label: "FAQ" }] : []),
  ];

  return (
    <>
      <PageHero entry={entry} page={page} jumps={jumps} />
      {slug === "emergency-dentist" && <EmergencyBand />}
      <TopicList
        page={page}
        variant={variants[entry.group] ?? "cards"}
        photo={sectionPhoto(entry)}
      />
      {slug === "our-services" && <ServicesIndex as="h2" />}
      <ResultsBand items={cases} />
      {showFaq && <FaqSection eyebrow={page.faqEyebrow} faqs={page.faqs} />}
      <RelatedLinks entry={entry} related={page.related} />
      <CtaVisit title={page.ctaTitle} />
    </>
  );
}
