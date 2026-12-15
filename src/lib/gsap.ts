"use client";

/**
 * Single entry point for GSAP. Import gsap and plugins from HERE (never from "gsap"
 * directly) so plugins register exactly once and only what is used gets bundled.
 * Today only the Lenis smooth-scroll bridge uses it (gsap.ticker + ScrollTrigger);
 * add SplitText, useGSAP (@gsap/react) etc. here if animations are added later.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Lenis drives scrolling; don't refresh on mobile address-bar resizes.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };
