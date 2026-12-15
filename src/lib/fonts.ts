import { DM_Sans, Fraunces } from "next/font/google";

/** Body font. Self-hosted by next/font (no Google request), swap + size-adjusted fallback. */
export const fontSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans-src",
  display: "swap",
});

/** Heading font. Only preloaded if used above the fold (it is: hero h1). */
export const fontDisplay = Fraunces({
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display-src",
  display: "swap",
});

export const fontVariables = `${fontSans.variable} ${fontDisplay.variable}`;
