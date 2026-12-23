import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseById, cases, categoryLabel, type CaseCategory } from "@/content/cases";
import { CaseFigure } from "@/components/cases/case-figure";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

const featured = ["makeover-10", "crown-1", "makeover-8", "full-arch-4"] as const;

/** Four real patients side by side (same 4:5 face crop), then case counts by treatment. */
export function SmileResults() {
  const counts = cases.reduce<Partial<Record<CaseCategory, number>>>((acc, c) => {
    acc[c.category] = (acc[c.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <section className="deco deco-arch-tr bg-surface section">
      <div className="container-site">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>Smile gallery</Eyebrow>
          <h2 className="mt-5 type-h2">
            Real patients, <em>real results</em>
          </h2>
          <p className="mt-5 max-w-2xl type-body">
            Every photo here shows an Aura Family & Implant Dentistry patient. Drag the handle on
            each photo to compare before and after. Individual results vary.
          </p>
        </div>

        <div
          data-reveal-stagger
          className="mt-10 grid grid-cols-4 gap-grid max-bp1200:grid-cols-2 max-bp576:grid-cols-1"
        >
          {featured.map((id, i) => (
            <CaseFigure
              key={id}
              item={caseById(id)}
              sizes="(max-width: 575px) 92vw, (max-width: 1199px) 46vw, 23vw"
              className={i > 1 ? "max-bp576:hidden" : undefined}
            />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <ul className="flex flex-wrap gap-2">
            {(Object.keys(counts) as CaseCategory[]).map((k) => (
              <li key={k}>
                <Link
                  href="/smile-gallery"
                  className="chip-fx inline-flex min-h-10 items-center gap-2 rounded-btn border border-line-strong bg-canvas px-4 text-small text-ink transition-colors duration-300 [--fx-fill:var(--color-primary)] hover:border-primary hover:text-on-primary"
                >
                  {categoryLabel[k]}
                  <span className="text-caption tabular-nums opacity-60">{counts[k]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/smile-gallery" size="lg">
            View all {cases.length} cases <ArrowRight aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
