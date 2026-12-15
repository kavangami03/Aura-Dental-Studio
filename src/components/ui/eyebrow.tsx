import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Small uppercase label used above section headings, led by a line-art gold smiley whose
 * mouth is the crescent from the Aura logo. The smiley tilts when the label is hovered.
 */
export function Eyebrow({
  children,
  className,
  center,
}: {
  children: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <p
      className={cn(
        "group/eyebrow flex items-center gap-2.5 type-eyebrow",
        center && "justify-center",
        className,
      )}
    >
      <Smiley />
      {children}
    </p>
  );
}

function Smiley() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-[1.375rem] shrink-0 text-accent transition-transform duration-500 ease-out-expo group-hover/eyebrow:-rotate-12"
    >
      <circle cx="12" cy="12" r="10.4" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="8.7" cy="9.7" r="1.2" fill="currentColor" />
      <circle cx="15.3" cy="9.7" r="1.2" fill="currentColor" />
      <path
        d="M6.6 13.2c1.4 2.9 3.2 4.2 5.4 4.2s4-1.3 5.4-4.2c-1.7 1.4-3.5 2.1-5.4 2.1s-3.7-.7-5.4-2.1z"
        fill="currentColor"
      />
    </svg>
  );
}
