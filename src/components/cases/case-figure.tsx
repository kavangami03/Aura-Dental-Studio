import Image from "next/image";
import { caseAlt, categoryLabel, type SmileCase } from "@/content/cases";
import { cn } from "@/lib/utils";
import { BeforeAfter } from "./before-after";

/** One real patient case: a compare slider for pairs, the supplied composite otherwise. */
export function CaseFigure({
  item,
  sizes,
  className,
  frameClassName,
  caption = true,
  priority,
  ratio,
}: {
  item: SmileCase;
  sizes: string;
  className?: string;
  frameClassName?: string;
  caption?: boolean;
  priority?: boolean;
  /** Fixed frame ratio for compare sliders (see BeforeAfter). */
  ratio?: string;
}) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      {item.kind === "pair" ? (
        <BeforeAfter
          before={item.before}
          after={item.after}
          beforeAlt={caseAlt(item, "before")}
          afterAlt={caseAlt(item, "after")}
          sizes={sizes}
          priority={priority}
          align={item.align}
          ratio={ratio}
          className={cn("rounded-card", frameClassName)}
        />
      ) : (
        <div className={cn("relative overflow-hidden rounded-card bg-surface-2", frameClassName)}>
          <Image
            src={item.image}
            alt={caseAlt(item)}
            sizes={sizes}
            placeholder="blur"
            preload={priority}
            loading={priority ? "eager" : undefined}
            fetchPriority={priority ? "high" : undefined}
            className="h-auto w-full"
          />
        </div>
      )}
      {caption && (
        <figcaption className="flex items-center justify-between gap-3 text-small">
          <span className="font-semibold text-ink">{categoryLabel[item.category]}</span>
          <span className="text-muted">
            {item.kind === "pair" ? "Drag to compare" : "Before & after"}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
