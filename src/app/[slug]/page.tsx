import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bandCases, getEntry, getPage, templateSlugs } from "@/content/site-map";
import { pageMetadata } from "@/lib/metadata";
import { CtaVisit } from "@/components/page/cta-visit";
import { FaqSection } from "@/components/page/faq-section";
import { PageHero } from "@/components/page/page-hero";
import { RelatedLinks } from "@/components/page/related-links";
import { ResultsBand } from "@/components/page/results-band";
import { TopicList } from "@/components/page/topic-list";
import { ServicesIndex } from "@/components/sections/services-index";

/** Every page here is built from its slug, so there is no shared shell to prefetch: each page
 * is prerendered on its own (generateStaticParams) and navigations fetch that page. */
export const instant = false;

export function generateStaticParams() {
  return templateSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page || !templateSlugs.includes(slug)) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${slug}`,
  });
}

/** Shared template for every treatment and information page from the client's sitemap. */
export default async function ContentPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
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
      <TopicList page={page} />
      {slug === "our-services" && <ServicesIndex as="h2" />}
      <ResultsBand items={cases} />
      {showFaq && <FaqSection eyebrow={page.faqEyebrow} faqs={page.faqs} />}
      <RelatedLinks entry={entry} related={page.related} />
      <CtaVisit title={page.ctaTitle} />
    </>
  );
}
