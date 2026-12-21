import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Phone, Stethoscope } from "lucide-react";
import heroBg from "@/assets/images/stock/home-hero-family.jpg";
import { site } from "@/config/site";
import { ArchLines } from "@/components/graphics/seal";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

const services = [
  ["/dental-implants", "Dental Implants"],
  ["/all-on-x-dental-implants", "All-on-X"],
  ["/family-dentistry", "Family Dentistry"],
  ["/invisalign", "Invisalign"],
  ["/porcelain-veneers", "Porcelain Veneers"],
  ["/teeth-whitening", "Teeth Whitening"],
  ["/dental-crowns", "Crowns"],
  ["/emergency-dentist", "Emergency Care"],
  ["/tmj-treatment", "TMJ Treatment"],
] as const;

const highlights = ["New patients welcome", "Implants & All-on-X", "Family & emergency care"];

/** Three ways to start (the reference site's offer-card strip, without prices). */
const rail: { k: string; v: string; href: string; cta: string; external?: boolean }[] = [
  {
    k: "Emergency visits",
    v: "Tooth pain or a broken tooth? Call us first",
    href: "/emergency-dentist",
    cta: "Emergency dentistry",
  },
  {
    k: "New patients",
    v: "Checkups and cleanings for the whole family",
    href: "/patient-information",
    cta: "New patient information",
  },
  {
    k: "Implant consultations",
    v: "Find out if dental implants are right for you",
    href: "/dental-implant-consultation",
    cta: "About your consultation",
  },
];

/**
 * Home hero, after the Hampton reference: every word sits on a flat canvas panel (fixed
 * contrast, no shade behind the copy), and a family photo fills the right side, dissolving
 * into the panel through a long horizontal fade. On tablets and phones the photo drops below
 * the copy. The photo and the H1 are the LCP: priority, never animated.
 */
/** Small gold tooth outline (echoes the logo mark) used between treatment names. */
function ToothMark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-[clamp(1.25rem,1rem+0.8vw,2rem)] shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    >
      <path d="M12 4.2c-1.6-1.3-4.3-1.9-6.2-.6C3.6 5 3.5 8 4.4 10.6c.8 2.3 1 4.6 1.4 7 .3 1.9.8 3.6 2 3.6 1.4 0 1.6-2.2 2-4 .3-1.4.9-2.6 2.2-2.6s1.9 1.2 2.2 2.6c.4 1.8.6 4 2 4 1.2 0 1.7-1.7 2-3.6.4-2.4.6-4.7 1.4-7 .9-2.6.8-5.6-1.4-7-1.9-1.3-4.6-.7-6.2.6z" />
    </svg>
  );
}

export function HomeHero() {
  const marquee = [...services, ...services];

  return (
    <section className="relative overflow-x-clip">
      <div className="deco deco-smile-bl relative isolate overflow-hidden bg-canvas max-bp1200:flex max-bp1200:flex-col">
        <div className="relative container-site grid min-h-[clamp(36rem,calc(100svh-11rem),50rem)] grid-cols-12 items-center gap-x-grid py-[clamp(3.5rem,2rem+4vw,6.5rem)] max-bp1200:min-h-0 max-bp1200:pb-12">
          <div className="col-span-6 max-bp1400:col-span-7 max-bp1200:col-span-12 max-bp1200:max-w-[42rem]">
            <Eyebrow>Aura Family & Implant Dentistry · Feasterville, PA</Eyebrow>
            <h1 className="mt-6 max-w-[14ch] type-display">
              Dedicated family &amp; implant dentistry in{" "}
              <em className="underline decoration-accent decoration-[0.05em] underline-offset-[0.16em]">
                Feasterville, PA
              </em>
            </h1>
            <p className="mt-7 type-lead max-w-[34rem]">
              One practice for the whole family: checkups and cleanings, emergency care, cosmetic
              dentistry and dental implants, planned around you.
            </p>
            <p className="mt-4 flex max-w-[34rem] flex-wrap items-center gap-x-2 gap-y-1 text-small text-copy italic">
              <Stethoscope aria-hidden className="size-4 text-eyebrow not-italic" />
              With Dr. Aarti Lala &amp; Dr. Krunal Patel.
              <Link
                href="/meet-our-dentists"
                className="inline-flex min-h-8 items-center gap-1 font-semibold text-ink not-italic underline underline-offset-4 hover:text-heading-em"
              >
                Meet your dentists <ArrowUpRight aria-hidden className="size-3.5" />
              </Link>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={site.phoneHref} size="lg">
                <Phone aria-hidden />
                Call {site.contact.phone}
              </Button>
              <Button
                href="#services"
                variant="outline"
                size="lg"
                className="[--face-bg:var(--color-surface)]"
              >
                Our dental services <ArrowDown aria-hidden />
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-small font-semibold text-ink"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                    <Check aria-hidden className="size-3" strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Photo: right side on desktop, below the copy on tablets and phones */}
        <div className="absolute inset-y-0 right-0 -z-10 w-[70%] max-bp1400:w-[68%] max-bp1200:relative max-bp1200:inset-auto max-bp1200:z-0 max-bp1200:aspect-[2/1] max-bp1200:w-full max-bp768:aspect-[16/10] max-bp576:aspect-[4/3]">
          <Image
            src={heroBg}
            alt="Three generations of a smiling family hugging together at home"
            fill
            preload
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
            sizes="(max-width: 1199px) 100vw, 70vw"
            className="object-cover object-[85%_30%]"
          />
          {/* Fade into the panel: from the left on desktop, from the top below 1024 */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 w-[48%] bg-[linear-gradient(90deg,var(--color-canvas)_0%,var(--color-canvas)_18%,color-mix(in_oklab,var(--color-canvas)_78%,transparent)_45%,color-mix(in_oklab,var(--color-canvas)_35%,transparent)_72%,transparent_100%)] max-bp1200:hidden"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-canvas)_85%,transparent),transparent)] max-bp1200:h-1/3 max-bp1200:bg-[linear-gradient(180deg,var(--color-canvas),transparent)]"
          />
        </div>
      </div>

      {/* Treatment strip along the foot of the hero */}
      <div className="border-y border-line bg-canvas py-[clamp(0.625rem,0.45rem+0.6vw,1.25rem)]">
        <nav aria-label="Popular treatments" className="flex overflow-hidden">
          <ul className="flex w-max shrink-0 items-center hover:[animation-play-state:paused] motion-safe:animate-marquee">
            {marquee.map(([href, label], i) => (
              <li
                key={`${href}-${i}`}
                className="flex items-center"
                aria-hidden={i >= services.length || undefined}
              >
                <Link
                  href={href}
                  tabIndex={i >= services.length ? -1 : undefined}
                  className={
                    i % 2
                      ? "px-[clamp(1rem,0.6rem+1.5vw,2.5rem)] font-display text-[clamp(1.75rem,1.2rem+2vw,3.5rem)] leading-[1.3] font-medium whitespace-nowrap text-transparent transition-colors duration-300 [-webkit-text-stroke:1px_var(--color-ink)] hover:text-accent hover:[-webkit-text-stroke-color:var(--color-accent)]"
                      : "px-[clamp(1rem,0.6rem+1.5vw,2.5rem)] font-display text-[clamp(1.75rem,1.2rem+2vw,3.5rem)] leading-[1.3] font-medium whitespace-nowrap text-ink transition-colors duration-300 hover:text-accent-700"
                  }
                >
                  {label}
                </Link>
                <ToothMark />
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Info rail: a navy booking panel anchors three typographic links */}
      <div className="relative z-10 container-site pt-[clamp(2.5rem,2rem+2vw,4rem)]">
        <div className="grid grid-cols-12 overflow-hidden rounded-card border-[6px] border-canvas bg-surface shadow-lift">
          <a
            href={site.phoneHref}
            className="group relative isolate col-span-4 flex flex-col justify-between gap-8 overflow-hidden p-[clamp(1.5rem,1rem+1.5vw,2.5rem)] theme-brand max-bp1200:col-span-12 max-bp1200:flex-row max-bp1200:items-end max-bp768:flex-col max-bp768:items-start"
          >
            <ArchLines
              count={4}
              className="absolute -right-10 -bottom-6 -z-10 h-[130%] text-heading-em/30"
            />
            <span className="flex flex-col">
              <span className="type-eyebrow">Schedule an appointment</span>
              <span className="mt-3 font-display text-h4 text-balance text-ink">
                Call our team <em className="text-heading-em">to book</em>
              </span>
            </span>
            <span className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:-rotate-12">
                <Phone aria-hidden className="size-5" />
              </span>
              <span className="font-display text-[clamp(1.375rem,1.1rem+1vw,2rem)] whitespace-nowrap text-ink tabular-nums">
                {site.contact.phone}
              </span>
            </span>
          </a>

          <ul className="col-span-8 grid grid-cols-3 max-bp1200:col-span-12 max-bp768:grid-cols-1">
            {rail.map(({ k, v, href, cta, external }, i) => (
              <li
                key={k}
                className="flex [&+&]:border-l [&+&]:border-line max-bp768:[&+&]:border-t max-bp768:[&+&]:border-l-0"
              >
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  className="group flex w-full flex-col justify-between gap-6 px-[clamp(1.25rem,0.75rem+1.25vw,2.25rem)] py-[clamp(1.25rem,1rem+1vw,2rem)] transition-colors hover:bg-canvas max-bp768:gap-3"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="flex items-baseline gap-3">
                      <span className="font-display text-h6 text-accent italic tabular-nums">
                        0{i + 1}
                      </span>
                      <span className="type-eyebrow">{k}</span>
                    </span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="font-display text-h5 text-balance text-ink">{v}</span>
                    <span className="text-small text-copy underline decoration-line-strong underline-offset-4 group-hover:decoration-current">
                      {cta}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
