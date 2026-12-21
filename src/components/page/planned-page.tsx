import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/config/site";
import { navTrail, type PlannedPageInfo } from "@/content/site-map";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArchLines } from "@/components/graphics/seal";
import { Breadcrumbs } from "./breadcrumbs";
import { CtaVisit } from "./cta-visit";
import { FaqSection } from "./faq-section";
import { HeadingWithPlace } from "./page-hero";

/**
 * Placeholder for a menu page whose copy has not been supplied yet. It makes no clinical or
 * service claims: it names the topic, says the page is being prepared, offers the phone line
 * and lists the other pages in the same menu group. Noindexed until the real page replaces it.
 */
export function PlannedPage({
  page,
  faqs = [],
}: {
  page: PlannedPageInfo;
  /** Ready-written questions (e.g. the general FAQ): shown instead of the "preparing" note. */
  faqs?: { q: string; a: string }[];
}) {
  const href = `/${page.slug}`;
  const trail = navTrail(href);
  const siblings = (trail?.siblings ?? []).filter((l) => l.href !== href);
  const where = [trail?.menu.label, trail?.group].filter(Boolean).join(" · ");

  return (
    <>
      <section className="relative overflow-hidden border-b border-line pt-section-sm pb-section">
        <ArchLines
          className="pointer-events-none absolute -right-16 -bottom-10 h-[115%] text-line max-bp992:hidden"
          count={4}
        />
        <div className="relative container-site">
          <Breadcrumbs label={page.label} path={href} />
          <Eyebrow>{where || site.name}</Eyebrow>
          <h1 className="mt-5 max-w-[18ch] type-h1">
            <HeadingWithPlace text={`${page.label} in Feasterville, PA`} />
          </h1>
          <p className="mt-6 type-lead max-w-[40rem]">
            {faqs.length
              ? "Answers to questions patients often ask before their first visit. Can't find yours? Call our team."
              : "We are preparing this page. In the meantime, our team is happy to answer your questions by phone."}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={site.phoneHref} size="lg">
              <Phone aria-hidden />
              Call {site.contact.phone}
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact our office
            </Button>
          </div>
        </div>
      </section>

      {faqs.length > 0 && <FaqSection eyebrow="Common questions" faqs={faqs} />}

      {siblings.length > 0 && (
        <section className="section-sm">
          <div className="container-site">
            <div className="flex justify-center">
              <Eyebrow center>
                {trail?.group ? `More in ${trail.group}` : `More in ${trail?.menu.label}`}
              </Eyebrow>
            </div>
            <ul
              data-reveal-stagger
              className="mt-8 grid grid-cols-3 gap-x-grid border-t border-line max-bp992:grid-cols-2 max-bp576:grid-cols-1"
            >
              {siblings.map((l) => (
                <li key={l.label} className="border-b border-line">
                  <Link
                    href={l.href}
                    className="group flex min-h-16 items-center justify-between gap-4 py-3 text-h5 font-medium text-ink"
                  >
                    {l.label}
                    <ArrowRight
                      aria-hidden
                      className="size-4 shrink-0 text-eyebrow transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaVisit />
    </>
  );
}
