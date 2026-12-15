import { ArrowRight } from "lucide-react";
import type { SmileCase } from "@/content/cases";
import { CaseFigure } from "@/components/cases/case-figure";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

/** Navy band of real before/after cases from the practice, linking to the full gallery. */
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
  const cols = items.length >= 3 ? "grid-cols-3" : "grid-cols-2";
  return (
    <section
      id="results"
      className="deco deco-gold deco-arch-tr scroll-mt-header section theme-brand"
    >
      <div className="container-site">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>Real patients</Eyebrow>
          <h2 className="mt-5 type-h2">{title}</h2>
          <p className="mt-5 max-w-2xl type-body">{intro}</p>
          <Button
            href="/smile-gallery"
            variant="outline"
            className="mt-8 shrink-0 [--face-line:var(--color-line)]"
          >
            See the smile gallery <ArrowRight aria-hidden />
          </Button>
        </div>
        <div
          className={cn(
            "mt-14 grid items-start gap-grid max-bp992:grid-cols-2 max-bp576:grid-cols-1",
            cols,
          )}
        >
          {items.map((item) => (
            <CaseFigure
              key={item.id}
              item={item}
              sizes={
                items.length >= 3
                  ? "(max-width: 575px) 92vw, (max-width: 991px) 46vw, 30vw"
                  : "(max-width: 575px) 92vw, 46vw"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
