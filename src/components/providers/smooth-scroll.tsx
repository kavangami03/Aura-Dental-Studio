"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Lenis smooth scroll driven by GSAP's ticker, so Lenis and ScrollTrigger share one
 * requestAnimationFrame loop (no jitter between smooth scroll and scroll animations).
 * Touch devices keep native scrolling (Lenis default: syncTouch off), which feels best on phones.
 * Reduced-motion users get instant wheel scrolling; anchors and scrollTo still work.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion() ?? false;

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false, // GSAP's ticker drives Lenis (see LenisGsapBridge)
        lerp: reduce ? 1 : 0.1,
        smoothWheel: !reduce,
        anchors: { offset: -88 }, // header height + breathing room
      }}
    >
      <LenisGsapBridge />
      <RouteScrollReset />
      {children}
    </ReactLenis>
  );
}

/** Must render inside <ReactLenis> so useLenis resolves the live instance. */
function LenisGsapBridge() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();
    return () => gsap.ticker.remove(update);
  }, [lenis]);

  return null;
}

/**
 * Every link to another page opens it at the top. Lenis keeps its own scroll position, so after
 * a client-side navigation it would carry the old page's position (e.g. a footer link opened
 * the next page at its footer). #anchor links keep their jump; browser Back/Forward return to
 * the position each page was left at (remembered per path).
 */
function RouteScrollReset() {
  const lenis = useLenis();
  const pathname = usePathname();
  const lastPath = useRef(pathname);
  const historyNav = useRef(false);
  const saved = useRef(new Map<string, number>());
  // While a navigation is under way the router moves the page; don't record those positions.
  const frozen = useRef(false);

  useEffect(() => {
    const onPop = () => {
      historyNav.current = true;
      frozen.current = true;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      // Only links to another page of this site; same-page #anchors keep normal scrolling.
      if (a && a.origin === location.origin && a.pathname !== location.pathname)
        frozen.current = true;
    };
    const onScroll = () => {
      if (!frozen.current) saved.current.set(lastPath.current, window.scrollY);
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (lastPath.current === pathname) {
      frozen.current = false; // same page (e.g. #anchor link): keep recording
      return;
    }
    lastPath.current = pathname;
    const back = historyNav.current;
    historyNav.current = false;
    if (!back && window.location.hash) {
      frozen.current = false;
      return;
    }
    const y = back ? (saved.current.get(pathname) ?? 0) : 0;
    const go = () => {
      lenis?.scrollTo(y, { immediate: true, force: true });
      window.scrollTo(0, y);
    };
    go();
    // The page may still be laying out: settle once more on the next frame, then record again.
    requestAnimationFrame(() => {
      if (back) go();
      frozen.current = false;
    });
  }, [pathname, lenis]);

  return null;
}
