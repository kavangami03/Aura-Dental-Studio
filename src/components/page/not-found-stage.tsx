"use client";

import { Pointer } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Molar outline, viewBox 0 0 100 120. Shared by the empty socket and the floating tooth. */
const TOOTH =
  "M22 10C9 11 3 27 6 44c2 13 8 21 10 36 2 17 4 32 13 32 9 0 10-16 13-27 2-7 14-7 16 0 3 11 4 27 13 27 9 0 11-15 13-32 2-15 8-23 10-36 3-17-3-33-16-34-12-1-18 8-28 8S34 9 22 10Z";

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`nf-sparkle absolute ${className}`}>
      <path
        d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * The animated "4 [missing tooth] 4" of the 404 page.
 *
 * Motion layers (outer → inner), so CSS and GSAP never animate the same element:
 * - CSS entrance (runs from first paint, no JS needed): the 4s rise out of a mask, the socket
 *   draws in, the tooth drops in with a wobble, then floats forever; sparkles twinkle.
 * - `.lean` (GSAP quickTo): on fine pointers the tooth leans towards the cursor.
 * - `.lift` (GSAP): clicking the tooth drops it into the socket, the row squashes, then it
 *   pops back out and floats again.
 * Transform/opacity only; reduced motion shows the final state and keeps the click instant.
 */
export function NotFoundStage() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const [row] = q(".nf-row");
    const [slot] = q(".nf-slot");
    const [lean] = q(".nf-lean");
    const [lift] = q(".nf-lift");
    const [float] = q(".nf-float");
    const [socket] = q(".nf-socket");
    const [button] = q("button");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const k = reduce ? 0.001 : 1;

    // Pointer lean (desktop, motion allowed)
    let onMove: ((e: PointerEvent) => void) | undefined;
    if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const toX = gsap.quickTo(lean, "x", { duration: 0.9, ease: "power3.out" });
      const toR = gsap.quickTo(lean, "rotation", { duration: 0.9, ease: "power3.out" });
      onMove = (e) => {
        const r = slot.getBoundingClientRect();
        const dx = gsap.utils.clamp(
          -1,
          1,
          (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2),
        );
        toX(dx * r.width * 0.28);
        toR(dx * 10);
      };
      window.addEventListener("pointermove", onMove);
    }

    // Click: put the tooth back, then let it pop out again
    let busy = false;
    let tl: gsap.core.Timeline | undefined;
    const onClick = () => {
      if (busy) return;
      busy = true;
      const current = getComputedStyle(float).transform;
      float.style.animation = "none";
      gsap.set(float, { transform: current === "none" ? "" : current });
      const drop = slot.offsetHeight * 0.5;
      tl = gsap
        .timeline({
          defaults: { ease: "expo.out" },
          onComplete: () => {
            gsap.set(float, { clearProps: "transform" });
            float.style.animation = "";
            float.style.animationDelay = "0s";
            busy = false;
          },
        })
        .to([lean, float], { x: 0, y: 0, rotation: 0, duration: 0.3 * k })
        .to(lift, { y: drop, duration: 0.45 * k, ease: "power3.in" })
        .to(socket, { autoAlpha: 0, duration: 0.15 * k }, "<0.3")
        .to(row, { scaleY: 0.93, scaleX: 1.03, duration: 0.12 * k, ease: "power2.out" }, ">-0.02")
        .to(row, { scaleY: 1, scaleX: 1, duration: 0.7 * k, ease: "elastic.out(1, 0.4)" })
        .to(q(".nf-sparkle-wrap"), { scale: 1.35, duration: 0.25 * k, yoyo: true, repeat: 1 }, "<")
        .to(lift, { y: 0, duration: 0.9 * k, ease: "back.out(2.2)" }, "+=1.2")
        .to(socket, { autoAlpha: 1, duration: 0.3 * k }, "<");
    };
    button.addEventListener("click", onClick);

    return () => {
      if (onMove) window.removeEventListener("pointermove", onMove);
      button.removeEventListener("click", onClick);
      tl?.kill();
      gsap.set([row, lean, lift, float, socket], { clearProps: "all" });
    };
  }, []);

  return (
    <div ref={root} className="nf flex flex-col items-center">
      <div
        aria-hidden
        className="nf-row flex origin-bottom items-end justify-center font-display text-[clamp(7rem,2rem+11vw,15rem)] leading-[0.8] font-normal tracking-tight text-primary"
      >
        <span className="block overflow-hidden px-[0.02em] pt-[0.08em] pb-[0.04em]">
          <span className="nf-digit block">4</span>
        </span>

        <span className="nf-slot relative mx-[0.08em] mb-[0.06em] block aspect-[100/120] w-[0.6em]">
          {/* Empty socket */}
          <svg
            viewBox="-4 -4 108 128"
            className="nf-socket absolute inset-0 size-full overflow-visible"
          >
            <path
              d={TOOTH}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="nf-socket-path"
            />
          </svg>
          {/* Floating tooth (decorative; the button below is the accessible control) */}
          <span className="nf-lean absolute inset-x-0 top-[-50%] block h-full">
            <span className="nf-lift block size-full">
              <span className="nf-drop block size-full">
                <span className="nf-float block size-full">
                  <svg viewBox="-4 -4 108 128" className="size-full overflow-visible">
                    <path
                      d={TOOTH}
                      fill="var(--color-surface)"
                      stroke="var(--color-primary)"
                      strokeWidth="3"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M20 24c4-5 10-6 15-3"
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </span>
              </span>
            </span>
          </span>
          <span className="nf-sparkle-wrap pointer-events-none absolute inset-x-0 top-[-50%] block h-full text-accent">
            <Sparkle className="-top-[8%] -left-[22%] size-[22%] [animation-delay:1.9s]" />
            <Sparkle className="top-[6%] -right-[26%] size-[16%] [animation-delay:2.4s]" />
            <Sparkle className="top-[58%] -right-[18%] size-[11%] [animation-delay:2.9s]" />
          </span>
        </span>

        <span className="block overflow-hidden px-[0.02em] pt-[0.08em] pb-[0.04em]">
          <span className="nf-digit block [animation-delay:0.12s]">4</span>
        </span>
      </div>

      <button
        type="button"
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-btn px-3 type-small text-muted transition-colors hover:text-primary"
      >
        <Pointer aria-hidden className="nf-hand size-4 text-accent" />
        Tap the tooth to put it back
      </button>
    </div>
  );
}
