"use client";

import { useState } from "react";
import { categoryLabel, type CaseCategory, type SmileCase } from "@/content/cases";
import { cn } from "@/lib/utils";
import { CaseFigure } from "./case-figure";

type Filter = "all" | CaseCategory;

/** Filterable grid of every case. Filters are real toggle buttons (aria-pressed). */
export function Gallery({ items }: { items: SmileCase[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const present = [...new Set(items.map((c) => c.category))];
  const filters: Filter[] = ["all", ...present];
  const shown = filter === "all" ? items : items.filter((c) => c.category === filter);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter cases by treatment"
        className="flex flex-wrap justify-center gap-2"
      >
        {filters.map((f) => {
          const count = f === "all" ? items.length : items.filter((c) => c.category === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "chip-fx inline-flex min-h-11 items-center gap-2 rounded-btn border px-5 text-small font-medium transition-colors duration-300 [--fx-fill:var(--color-primary)]",
                filter === f
                  ? "border-primary bg-primary text-on-primary"
                  : "border-line-strong bg-surface text-copy hover:border-primary hover:text-on-primary",
              )}
            >
              {f === "all" ? "All cases" : categoryLabel[f]}
              <span className="tabular-nums opacity-70">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "case" : "cases"}
      </p>
      <div className="mt-10 columns-4 gap-grid max-bp1400:columns-3 max-bp992:columns-2 max-bp576:columns-1">
        {shown.map((item) => (
          <CaseFigure
            key={item.id}
            item={item}
            sizes="(max-width: 575px) 92vw, (max-width: 991px) 46vw, (max-width: 1399px) 30vw, 23vw"
            className="mb-[var(--spacing-grid)] break-inside-avoid"
          />
        ))}
      </div>
    </div>
  );
}
