import { ArrowRight } from "lucide-react";
import type { SmileCase } from "@/content/cases";
import { CaseFigure } from "@/components/cases/case-figure";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

/** Frame ratio, column span and image sizes by number of cases, so the band stays compact. */
const layout = {
  1: {
    ratio: "16 / 10",
    span: "col-span-7 col-start-6 max-w-[48rem] justify-self-end w-full",
    cols: "grid-cols-1",
    sizes: "(max-width: 1199px) 92vw, 55vw",
  },
  2: {
    ratio: "1 / 1",
    span: "col-span-8 col-start-5",
    cols: "grid-cols-2 max-bp576:grid-cols-1 max-bp576:[&>*:nth-child(n+2)]:hidden",
    sizes: "(max-width: 575px) 92vw, (max-width: 1199px) 46vw, 30vw",
  },
  3: {
    ratio: "4 / 5",
    span: "col-span-8 col-start-5",
    cols: "grid-cols-3 max-bp768:grid-cols-1 max-bp768:[&>*:nth-child(n+2)]:hidden",
    sizes: "(max-width: 767px) 92vw, (max-width: 1199px) 30vw, 20vw",
  },
} as const;

/**
 * Navy band of real before/after cases from the practice, linking to the full gallery.
 * Split layout: the text sits beside the cases, which share one fixed frame ratio. Phones show
 * only the first case (the gallery button leads to the rest).
 */
export function ResultsBand({
  items,
  title = (
    <>
      Real smiles from <em>our practice</em>
    </>
  ),
  intro = "Before-and-after photos of patients treated by our team. Every smile starts from a different place, so individual results vary.",
}: {
  items: SmileCase[];
  title?: React.ReactNode;
  intro?: string;
}) {
  if (!items.length) return null;
  const shown = items.slice(0, 3);
  const l = layout[shown.length as 1 | 2 | 3];

  return (
    <section
      id="results"
      className="deco deco-gold deco-arch-tr scroll-mt-header section-sm theme-brand"
    >
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-10">
        <div className="col-span-4 max-bp1200:col-span-12 max-bp1200:max-w-2xl">
          <Eyebrow>Real patients</Eyebrow>
          <h2 className="mt-5 type-h2">{title}</h2>
          <p className="mt-5 type-body">{intro}</p>
          <Button
            href="/smile-gallery"
            variant="outline"
            className="mt-8 [--face-line:var(--color-line)]"
          >
            See the Smile Gallery <ArrowRight aria-hidden />
          </Button>
        </div>
        <div
          className={cn(
            "grid gap-grid max-bp1200:col-span-12 max-bp1200:col-start-1",
            l.span,
            l.cols,
          )}
        >
          {shown.map((item) => (
            <CaseFigure key={item.id} item={item} ratio={l.ratio} sizes={l.sizes} />
          ))}
        </div>
      </div>
    </section>
  );
}
