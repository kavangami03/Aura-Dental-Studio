import Link from "next/link";
import { ArrowUpRight, Phone, Plus } from "lucide-react";
import type { FAQPage, WithContext } from "schema-dts";
import { site } from "@/config/site";
import { ArchLines } from "@/components/graphics/seal";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { FaqKeepOpen } from "./faq-keep-open";

/**
 * FAQ: a sticky navy "ask us" card on the left, and the questions as separate cards on the
 * right (native <details> group: one is always open, the first by default). FAQPage JSON-LD is emitted for the same list.
 */
export function FaqSection({
  eyebrow,
  faqs,
  title = "Frequently asked questions",
}: {
  eyebrow?: string;
  faqs: { q: string; a: string }[];
  title?: string;
}) {
  if (!faqs.length) return null;
  const schema: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="deco deco-arch-br scroll-mt-header section">
      <div className="container-site grid grid-cols-12 items-start gap-x-grid gap-y-8">
        {/* Ask-us card */}
        <div className="sticky top-[calc(var(--spacing-header)+1.5rem)] col-span-4 max-bp1024:static max-bp1024:col-span-12">
          <div className="relative isolate overflow-hidden rounded-card p-[clamp(1.5rem,1rem+1.5vw,2.75rem)] theme-brand">
            <ArchLines
              count={3}
              className="absolute -right-12 -bottom-10 -z-10 h-[55%] text-heading-em/10 max-bp1024:h-[140%]"
            />
            <p className="type-eyebrow">{eyebrow || "Common questions"}</p>
            <h2 className="mt-5 type-h3 text-balance">{title}</h2>
            <p className="mt-5 type-body">
              Can&apos;t find your answer? Our team is happy to help over the phone.
            </p>

            <div className="mt-8 border-t border-line pt-6">
              <p className="type-eyebrow">Call the office</p>
              <a
                href={site.phoneHref}
                className="mt-2 block font-display text-h3 text-ink tabular-nums hover:text-heading-em"
              >
                {site.contact.phone}
              </a>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Button href={site.phoneHref}>
                  <Phone aria-hidden />
                  Call now
                </Button>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current"
                >
                  Contact us <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="col-span-8 flex flex-col gap-3 max-bp1024:col-span-12">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              className="group faq-item rounded-card border border-line bg-surface transition-colors open:border-line-strong hover:border-line-strong"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-5 rounded-card px-[clamp(1.125rem,0.75rem+1vw,1.75rem)] py-5 focus-visible:outline-offset-[-2px] [&::-webkit-details-marker]:hidden">
                <span
                  aria-hidden
                  className="w-8 shrink-0 font-display text-h5 text-accent italic tabular-nums max-bp576:w-6"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-h5 text-balance text-ink">{f.q}</span>
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-on-primary"
                >
                  <Plus className="size-4" />
                </span>
              </summary>
              <div className="faq-answer px-[clamp(1.125rem,0.75rem+1vw,1.75rem)] pb-7">
                <p className="ml-13 max-w-[62ch] border-t border-line pt-5 type-body max-bp576:ml-0">
                  {f.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
      <FaqKeepOpen id="faq" />
      <JsonLd data={schema} />
    </section>
  );
}
