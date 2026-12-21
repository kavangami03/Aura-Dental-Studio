"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Site-wide entry animation (catalog M3 "everyday reveal", ScrollTrigger.batch): in every
 * <section> of the page (not the footer, which is always shown as is), each top-level block of the section's container (header, grid,
 * CTA row…) fades up as it scrolls into view. Children of an element marked
 * `data-reveal-stagger` (card grids, step lists) arrive one after another instead.
 *
 * Safe by construction:
 * - Only blocks still below the fold are hidden, so the hero / LCP and anything already on
 *   screen (anchor jumps, restored scroll) are never hidden or delayed.
 * - Hidden by JS only: without JavaScript everything is visible. Reduced motion: no-op.
 * - Transform + opacity only, one batched observer; inline styles are cleared once revealed.
 */
const CLEAR = "opacity,visibility,transform";

export function EntryReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let triggers: ScrollTrigger[] = [];
    let hidden: HTMLElement[] = [];

    const raf = requestAnimationFrame(() => {
      const blocks: HTMLElement[] = [];
      const isInside = (el: Element) => blocks.some((b) => b !== el && b.contains(el));

      document.querySelectorAll<HTMLElement>("main section").forEach((section) => {
        if (isInside(section) || section.closest("[data-reveal-skip]")) return;
        const container = section.querySelector<HTMLElement>(".container-site") ?? section;
        const kids = (el: Element) => Array.from(el.children) as HTMLElement[];
        for (const child of kids(container)) {
          if (child.matches("[data-reveal-stagger]")) blocks.push(...kids(child));
          else if (child.querySelector(":scope > [data-reveal-stagger]"))
            // wrapper holding a stagger group: reveal its parts, expanding the group into items
            for (const part of kids(child))
              blocks.push(...(part.matches("[data-reveal-stagger]") ? kids(part) : [part]));
          else blocks.push(child);
        }
      });

      const fold = window.innerHeight * 0.92;
      hidden = blocks.filter((el) => el.getBoundingClientRect().top > fold);
      if (!hidden.length) return;

      gsap.set(hidden, { autoAlpha: 0, y: 40 });
      triggers = ScrollTrigger.batch(hidden, {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.09,
            overwrite: true,
            clearProps: CLEAR,
          }),
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      triggers.forEach((t) => t.kill());
      gsap.set(hidden, { clearProps: CLEAR });
    };
  }, [pathname]);

  return null;
}
