import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ClipboardList, Phone } from "lucide-react";
import consultation from "@/assets/images/stock/home-consultation.jpg";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

/** Steps and checklist worded from the practice's own "What to Expect" and patient pages. */
const steps = [
  [
    "Consultation & exam",
    "Start with a conversation about your concerns and goals, followed by a thorough examination.",
  ],
  [
    "Your options, explained",
    "Your dentist explains whether treatment is appropriate, the reasonable alternatives, and the benefits and risks.",
  ],
  [
    "A personalized estimate",
    "When treatment is recommended, you receive a personalized estimate before anything begins.",
  ],
] as const;

const bring = [
  "Your current medication list",
  "Dental insurance details, if you have coverage",
  "Recent dental records or X‑rays, if available",
  "Your questions and goals for your smile",
];

/**
 * First visit: three numbered stops on a dashed gold line (vertical on phones), then a large
 * photo with the "before you come in" checklist card overlapping its edge, plus booking actions.
 */
export function FirstVisit() {
  return (
    <section className="section">
      <div className="container-site">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>Your first visit</Eyebrow>
          <h2 className="mt-5 type-h2">
            What to expect, <em>step by step</em>
          </h2>
          <p className="mt-5 max-w-2xl type-body">
            No pressure and no surprises: you leave your first appointment understanding your oral
            health and your choices.
          </p>
        </div>

        {/* Centred journey: navy numbered stops on one dashed gold line (vertical on phones) */}
        <ol
          data-reveal-stagger
          className="relative mt-16 grid grid-cols-3 gap-grid before:absolute before:top-8 before:right-[calc(100%/6)] before:left-[calc(100%/6)] before:border-t before:border-dashed before:border-accent max-bp992:mt-12 max-bp992:grid-cols-1 max-bp992:gap-0 max-bp992:before:hidden"
        >
          {steps.map(([title, text], i) => (
            <li
              key={title}
              className="relative flex flex-col items-center px-[clamp(0rem,1.5vw,2rem)] text-center max-bp992:grid max-bp992:grid-cols-[4rem_1fr] max-bp992:items-start max-bp992:gap-x-5 max-bp992:px-0 max-bp992:pb-10 max-bp992:text-left max-bp992:after:absolute max-bp992:after:top-[4.75rem] max-bp992:after:bottom-1 max-bp992:after:left-8 max-bp992:after:border-l max-bp992:after:border-dashed max-bp992:after:border-accent max-bp992:last:pb-0 max-bp992:last:after:hidden"
            >
              <span className="relative flex size-16 items-center justify-center rounded-full bg-primary font-display text-h4 text-on-primary italic ring-8 ring-canvas outline outline-offset-4 outline-accent">
                {i + 1}
              </span>
              <div className="mt-8 max-bp992:mt-3">
                <p className="type-eyebrow">Step {i + 1}</p>
                <h3 className="mt-3 type-h3 max-bp1200:type-h4 max-bp992:type-h3 max-bp576:type-h4">
                  {title}
                </h3>
                <p className="mx-auto mt-3 max-w-sm type-body max-bp992:mx-0 max-bp992:max-w-xl">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Large photo with the checklist card overlapping its edge (stacked on phones) */}
        <div className="mt-[clamp(3.5rem,2.5rem+3vw,6rem)] grid grid-cols-12 items-center">
          <div className="relative col-span-8 col-start-1 row-start-1 aspect-[3/2] overflow-hidden rounded-card max-bp1200:col-span-12 max-bp1200:aspect-video max-bp576:aspect-4/3">
            <Image
              src={consultation}
              alt="Dentist sitting with a patient in the treatment chair, talking through the visit"
              fill
              placeholder="blur"
              sizes="(max-width: 1199px) 92vw, 62vw"
              className="origin-right scale-[1.22] object-cover"
              style={{ objectPosition: "60% 50%" }}
            />
            <p className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full bg-surface/95 py-2 pr-4 pl-2 text-small font-semibold text-ink shadow-card max-bp1200:top-5 max-bp1200:bottom-auto max-bp576:top-3 max-bp576:left-3">
              <span
                aria-hidden
                className="flex size-7 items-center justify-center rounded-full bg-accent text-white"
              >
                <Check className="size-4" strokeWidth={2.5} />
              </span>
              New patients welcome
            </p>
          </div>

          <div className="relative z-1 col-span-5 col-start-8 row-start-1 rounded-card border border-line bg-surface p-[clamp(1.5rem,1rem+2vw,3.25rem)] shadow-lift max-bp1200:col-span-12 max-bp1200:col-start-1 max-bp1200:row-start-2 max-bp1200:mx-[clamp(0.75rem,4vw,3rem)] max-bp1200:-mt-16 max-bp576:mx-0 max-bp576:-mt-8">
            <p className="flex items-center gap-2.5 type-eyebrow">
              <ClipboardList aria-hidden className="size-4 text-accent" />
              Before you come in
            </p>
            <h3 className="mt-4 type-h3">Bring these to your first visit</h3>
            <ul className="mt-6 border-t border-line">
              {bring.map((b, i) => (
                <li
                  key={b}
                  className="flex items-center gap-4 border-b border-line py-4 text-body text-ink"
                >
                  <span aria-hidden className="w-6 shrink-0 font-display text-heading-em italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">{b}</span>
                  <span
                    aria-hidden
                    className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-white"
                  >
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href={site.phoneHref}>
                <Phone aria-hidden />
                Book your visit
              </Button>
              <Link
                href="/patient-information"
                className="inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline-offset-4 hover:underline"
              >
                New patient information <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
