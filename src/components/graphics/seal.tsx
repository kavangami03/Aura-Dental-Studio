import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Circular-text seal (adapted from the section kit's CircularText). The ring text is stretched
 * to close the circle exactly. The optional slow spin is transform-only and is switched off
 * for people who prefer reduced motion.
 */
export function Seal({
  text,
  id,
  spin = false,
  children,
  className,
}: {
  text: string;
  id: string;
  spin?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  const circumference = 2 * Math.PI * 38;
  return (
    <div aria-hidden className={cn("grid place-items-center rounded-full", className)}>
      <svg
        viewBox="0 0 100 100"
        className={cn(
          "absolute inset-0 size-full",
          spin && "motion-safe:animate-[spin_32s_linear_infinite]",
        )}
      >
        <defs>
          <path id={id} d="M50 50 m -38 0 a 38 38 0 1 1 76 0 a 38 38 0 1 1 -76 0" />
        </defs>
        <text className="fill-current text-[7.5px] font-semibold tracking-[0.08em] uppercase">
          <textPath href={`#${id}`} textLength={circumference - 2} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      {children}
    </div>
  );
}

/** Concentric arch outlines: the site's graphic device, drawn as hairlines. */
export function ArchLines({ className, count = 3 }: { className?: string; count?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 520"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      vectorEffect="non-scaling-stroke"
    >
      {Array.from({ length: count }, (_, i) => {
        const inset = 20 + i * 48;
        const r = 200 - inset;
        return <path key={i} d={`M${inset} 520V${200}a${r} ${r} 0 0 1 ${r * 2} 0v320`} />;
      })}
    </svg>
  );
}
