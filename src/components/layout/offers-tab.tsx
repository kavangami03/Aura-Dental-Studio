"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BadgePercent } from "lucide-react";

/** Section tones that paint a dark (navy) background. */
const DARK = ".theme-brand, .theme-dark";

/**
 * "Special Offers" ribbon: a gold bookmark on the right edge of the screen, vertically
 * centred, on every page (≥768px; phones get an offers button in the bottom call bar instead). The
 * letters of OFFERS stand upright one under another and the tail is notched (clip-path).
 * Hover pulls the ribbon down a little. Over navy sections (footer, navy bands) it turns cream
 * with navy text so it always stands out; that check runs at most once per frame on scroll.
 * Hidden on the offers page itself.
 */
export function OffersTab() {
  const pathname = usePathname();
  const ref = useRef<HTMLAnchorElement>(null);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      // Vertically centred on the screen, but never closer than 1.5rem to the header's real
      // bottom edge (the top bar above the header scrolls away).
      const header = document.querySelector("body header");
      const below = Math.max(0, header?.getBoundingClientRect().bottom ?? 0) + 24;
      const top = Math.max(below, (window.innerHeight - el.offsetHeight) / 2);
      el.style.top = `${top}px`;
      // Sample beside the ribbon at its top, middle and bottom; the majority decides the tone.
      const r = el.getBoundingClientRect();
      const x = Math.max(0, r.left - 2);
      const dark = [0.2, 0.5, 0.8].filter((t) =>
        document.elementFromPoint(x, top + r.height * t)?.closest(DARK),
      ).length;
      setOnDark(dark >= 2);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  if (pathname === "/special-offers") return null;

  return (
    <Link
      ref={ref}
      href="/special-offers"
      aria-label="Special offers"
      data-on-dark={onDark || undefined}
      className="group fixed top-header right-0 z-30 flex w-10 flex-col items-center gap-2.5 bg-accent pt-3.5 pb-6 text-on-accent transition-[translate,background-color,color] duration-500 ease-out-expo [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-0.625rem),0_100%)] hover:translate-y-0.5 data-on-dark:bg-canvas data-on-dark:text-primary max-bp768:hidden"
    >
      <BadgePercent aria-hidden className="size-[1.125rem] shrink-0" />
      <span
        aria-hidden
        className="h-px w-4 bg-current opacity-40 transition-opacity group-hover:opacity-70"
      />
      <span
        aria-hidden
        className="text-[0.75rem] leading-[1.4] font-bold tracking-[0.2em] [text-orientation:upright] [writing-mode:vertical-rl]"
      >
        OFFERS
      </span>
    </Link>
  );
}
