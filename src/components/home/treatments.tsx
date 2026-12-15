import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import implantConsult from "@/assets/images/stock/implant-consult-scan.jpg";
import familyChild from "@/assets/images/stock/family-child-checkup.jpg";
import cleaningHygienist from "@/assets/images/stock/cleaning-hygienist.jpg";
import invisalignAligner from "@/assets/images/stock/invisalign-aligner.jpg";
import rootCanal from "@/assets/images/stock/root-canal-dentist.jpg";
import tmjCompress from "@/assets/images/stock/tmj-jaw-compress.jpg";
import { caseAlt, caseById } from "@/content/cases";
import { entriesIn, groups } from "@/content/site-map";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button, ButtonInner, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Tile = {
  href: string;
  tag: string;
  title: string;
  text: string;
  img: StaticImageData;
  alt: string;
  position?: string;
  real?: boolean;
};

const makeover = caseById("makeover-2");

const feature: Tile = {
  href: "/dental-implants",
  tag: "Dental implants",
  title: "Replace one tooth, several, or a full arch",
  text: "Single-tooth implants, implant-supported dentures and All-on-X, each planned after a thorough evaluation of your bone, gums and bite.",
  img: implantConsult,
  alt: "Dentist reviewing a dental scan on a tablet with a patient in the chair",
  position: "40% 55%",
};

const tiles: Tile[] = [
  {
    href: "/family-dentistry",
    tag: "General",
    title: "Family dentistry",
    text: "Everyday care built around long-term health, with guidance as needs change.",
    img: familyChild,
    alt: "Young girl giving a thumbs up beside her dentist after a checkup",
    position: "60% 35%",
  },
  {
    href: "/dental-cleanings",
    tag: "Preventive",
    title: "Exams & cleanings",
    text: "Find decay and gum changes early, with recall visits set for you.",
    img: cleaningHygienist,
    alt: "Hygienist cleaning a relaxed patient's teeth",
    position: "50% 40%",
  },
  {
    href: "/invisalign",
    tag: "Orthodontics",
    title: "Invisalign clear aligners",
    text: "A discreet, removable way to straighten teeth gradually.",
    img: invisalignAligner,
    alt: "Hand holding a clear aligner tray",
    position: "50% 45%",
  },
  {
    href: "/dental-crowns",
    tag: "Restorative",
    title: "Crowns & root canals",
    text: "Save and strengthen damaged teeth, with every alternative explained.",
    img: rootCanal,
    alt: "Dentist wearing magnifying loupes treating a patient",
    position: "45% 35%",
  },
  {
    href: "/cosmetic-dentistry",
    tag: "Cosmetic",
    title: "Veneers & smile makeovers",
    text: "Thoughtful cosmetic options for a smile that still feels like you.",
    img: makeover.kind === "pair" ? makeover.after : implantConsult,
    alt: caseAlt(makeover, "after"),
    position: "50% 30%",
    real: true,
  },
  {
    href: "/tmj-treatment",
    tag: "Specialty",
    title: "TMJ / jaw pain",
    text: "Conservative options for jaw pain, clicking and tension.",
    img: tmjCompress,
    alt: "Woman holding a cold compress to her aching jaw",
    position: "40% 40%",
  },
];

function Card({ t, sizes, className }: { t: Tile; sizes: string; className?: string }) {
  return (
    <Link
      href={t.href}
      className={cn(
        "group flex flex-col overflow-hidden rounded-card border border-line bg-canvas transition-colors hover:border-line-strong",
        className,
      )}
    >
      <span className="relative block aspect-[4/3] overflow-hidden bg-surface-2">
        <Image
          src={t.img}
          alt={t.alt}
          fill
          placeholder="blur"
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
          style={{ objectPosition: t.position ?? "50% 50%" }}
        />
        <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-canvas/95 text-ink transition-colors group-hover:bg-primary group-hover:text-on-primary max-bp576:hidden">
          <ArrowUpRight aria-hidden className="size-4" />
        </span>
        {t.real && (
          <span className="absolute top-3 left-3 rounded-btn bg-canvas/95 px-3 py-1 text-caption font-semibold text-ink">
            Real patient
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col p-[clamp(1.125rem,1rem+0.6vw,1.5rem)] max-bp576:p-3.5">
        <span className="type-eyebrow max-bp576:hidden">{t.tag}</span>
        <span className="mt-2 font-display text-h5 leading-tight text-ink max-bp576:mt-0">
          {t.title}
        </span>
        <span className="mt-2 text-small text-copy max-bp576:hidden">{t.text}</span>
      </span>
    </Link>
  );
}

/**
 * Treatments: one large feature card (implants) beside a grid of photo cards, then a slim bar
 * linking to the three treatment groups and the full services overview.
 */
export function Treatments() {
  const keys = ["implants", "general", "cosmetic"] as const;
  const total = keys.reduce((n, k) => n + entriesIn(k).length, 0);
  return (
    <section id="services" className="deco deco-marks scroll-mt-header bg-surface section">
      <div className="container-site">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>Our services</Eyebrow>
          <h2 className="mt-5 type-h2">
            Care for every stage of <em>your smile</em>
          </h2>
          <p className="mt-5 max-w-2xl type-body">
            From a first checkup to a complete new smile, every treatment begins the same way: an
            examination, a clear explanation and an estimate before anything starts.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-grid">
          <Link
            href={feature.href}
            className="group btn-host col-span-4 flex flex-col overflow-hidden rounded-card theme-brand max-bp1200:col-span-12 max-bp1200:flex-row max-bp768:flex-col"
          >
            <span className="relative block min-h-[20rem] flex-1 overflow-hidden max-bp1200:min-h-[24rem] max-bp1200:w-1/2 max-bp1200:flex-none max-bp768:aspect-[4/3] max-bp768:min-h-0 max-bp768:w-full">
              <Image
                src={feature.img}
                alt={feature.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 767px) 92vw, (max-width: 1199px) 46vw, 30vw"
                className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                style={{ objectPosition: feature.position }}
              />
            </span>
            <span className="flex flex-col p-[clamp(1.5rem,1rem+1.5vw,2.5rem)] max-bp1200:flex-1 max-bp1200:justify-center">
              <span className="type-eyebrow">{feature.tag}</span>
              <span className="mt-3 font-display text-h3 leading-tight text-ink">
                {feature.title}
              </span>
              <span className="mt-3 type-body">{feature.text}</span>
              <span className={cn(buttonVariants({ size: "sm" }), "mt-6 self-start")}>
                <ButtonInner>
                  Explore dental implants <ArrowUpRight aria-hidden />
                </ButtonInner>
              </span>
            </span>
          </Link>

          <div
            data-reveal-stagger
            className="col-span-8 grid grid-cols-3 gap-grid max-bp1200:col-span-12 max-bp992:grid-cols-2 max-bp576:gap-3"
          >
            {tiles.map((t) => (
              <Card
                key={t.href}
                t={t}
                sizes="(max-width: 991px) 46vw, (max-width: 1199px) 30vw, 21vw"
              />
            ))}
          </div>
        </div>

        {/* Slim link bar: the header menu and footer already list every treatment */}
        <div className="mt-[clamp(2rem,1.5rem+1.5vw,3rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-card border border-line bg-canvas px-[clamp(1.25rem,1rem+1.25vw,2.25rem)] py-[clamp(1.25rem,1rem+0.75vw,1.75rem)]">
          <p className="flex flex-col gap-1">
            <span className="font-display text-h5 leading-tight text-ink">
              Looking for something else?
            </span>
            <span className="text-small text-copy">
              {total} treatments, explained in plain language.
            </span>
          </p>
          <nav
            aria-label="Treatment groups"
            className="flex flex-1 flex-wrap items-center justify-end gap-x-3 gap-y-2 max-bp1200:justify-start"
          >
            <ul className="flex flex-wrap gap-2">
              {keys.map((k, i) => {
                const g = groups.find((x) => x.key === k)!;
                return (
                  <li key={k}>
                    <Link
                      href={g.hub ?? "/our-services"}
                      className="chip-fx inline-flex min-h-11 items-center gap-2 rounded-btn border border-line-strong bg-surface pr-4 pl-3.5 text-small font-semibold text-ink transition-colors duration-300 [--fx-fill:var(--color-primary)] hover:border-primary hover:text-on-primary"
                    >
                      <span
                        aria-hidden
                        className="font-display text-body font-normal text-accent italic tabular-nums"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {g.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Button href="/our-services" size="sm">
              See all treatments <ArrowUpRight aria-hidden />
            </Button>
          </nav>
        </div>
      </div>
    </section>
  );
}
