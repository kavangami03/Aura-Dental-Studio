import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { entriesIn, groups, type GroupKey } from "@/content/site-map";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

const intro: Record<string, string> = {
  implants: "Replace one tooth, several teeth or a full arch, planned after a thorough evaluation.",
  general: "Everyday care for the whole family, from routine cleanings to urgent visits.",
  cosmetic: "Aligners, veneers and whitening, plus dedicated pages on lasers, Botox and TMJ.",
};

/**
 * The three treatment groups as columns of links (the prototype's home-page structure).
 * The first column is set in navy so the implant offer leads.
 */
export function ServicesIndex({
  heading = (
    <>
      Explore our <em>dental services</em>
    </>
  ),
  text = "Organized into implant, general and cosmetic dentistry, with dedicated pages for laser dentistry, dental Botox and TMJ education.",
  as: Tag = "h2",
}: {
  heading?: React.ReactNode;
  text?: string;
  as?: "h2" | "h3";
}) {
  const keys: GroupKey[] = ["implants", "general", "cosmetic"];
  return (
    <section id="services" className="scroll-mt-header section">
      <div className="container-site">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>Our services</Eyebrow>
          <Tag className="mt-5 type-h2">{heading}</Tag>
          <p className="mt-5 max-w-2xl type-body">{text}</p>
        </div>

        <div data-reveal-stagger className="mt-14 grid grid-cols-3 gap-grid max-bp1024:grid-cols-1">
          {keys.map((key, i) => {
            const group = groups.find((g) => g.key === key)!;
            const items = entriesIn(key);
            return (
              <div
                key={key}
                className={cn(
                  "flex flex-col rounded-card border border-line p-[clamp(1.5rem,1.2rem+1vw,2.25rem)]",
                  i === 0 ? "theme-brand" : "bg-surface",
                )}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="type-h4">{group.label}</h3>
                  <span className="text-caption text-muted tabular-nums">
                    {String(items.length).padStart(2, "0")} pages
                  </span>
                </div>
                <p className="mt-3 type-small max-bp768:text-body">{intro[key]}</p>
                <ul className="mt-6 border-t border-line">
                  {items.map((e) => (
                    <li key={e.slug} className="border-b border-line">
                      <Link
                        href={`/${e.slug}`}
                        className="group flex min-h-12 items-center justify-between gap-3 text-body text-copy hover:text-ink"
                      >
                        {e.label}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={group.hub ?? "/our-services"}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline-offset-4 hover:underline"
                >
                  Start with {group.label.toLowerCase()}{" "}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
