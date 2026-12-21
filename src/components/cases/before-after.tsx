"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useState } from "react";
import type { Align } from "@/content/cases";
import { cn } from "@/lib/utils";

const fit = (a?: [number, number, number]) =>
  a && (a[0] || a[1] || a[2] !== 1)
    ? { transformOrigin: "0 0", transform: `translate(${a[0]}%, ${a[1]}%) scale(${a[2]})` }
    : undefined;

/**
 * Before/after compare slider. A native range input drives it, so it works with keyboard
 * (arrow keys), touch and screen readers. Only the clip changes (no layout shift).
 */
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
  sizes,
  className,
  priority,
  align,
  ratio,
}: {
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  align?: Align;
  /** Fixed frame ratio such as "4 / 5" (photos are cropped to fill it); natural ratio otherwise. */
  ratio?: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <div
      className={cn("relative isolate overflow-hidden bg-surface-2 select-none", className)}
      style={{ aspectRatio: ratio ?? `${after.width} / ${after.height}` }}
    >
      <Image
        src={before}
        alt={beforeAlt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={priority}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        className="object-cover"
        style={fit(align?.before)}
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Image
          src={after}
          alt={afterAlt}
          fill
          sizes={sizes}
          placeholder="blur"
          preload={priority}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover"
          style={fit(align?.after)}
        />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-btn bg-ink/75 px-3 py-1 text-caption font-semibold tracking-wide text-canvas">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-btn bg-canvas/90 px-3 py-1 text-caption font-semibold tracking-wide text-ink">
        After
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-canvas"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-canvas text-ink shadow-lift">
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        Drag to compare before and after
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 z-10 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
