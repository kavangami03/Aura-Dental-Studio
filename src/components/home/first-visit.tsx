import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import patientMirror from "@/assets/images/stock/patient-info-mirror.jpg";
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
  "Recent dental records or X-rays, if available",
  "Your questions and goals for your smile",
];

/**
 * First visit: a three-step journey on a gold line (vertical on phones), then one panel
 * pairing a photo with the navy "before you come in" checklist and the booking actions.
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

        <ol className="mt-16 grid grid-cols-3 gap-grid max-bp992:mt-12 max-bp992:grid-cols-1 max-bp992:gap-0">
          {steps.map(([title, text], i) => (
            <li
              key={title}
              className="relative pr-[clamp(0rem,2vw,3rem)] after:absolute after:top-7 after:-right-[var(--spacing-grid)] after:left-14 after:h-px after:bg-accent last:after:hidden max-bp992:grid max-bp992:grid-cols-[3.5rem_1fr] max-bp992:gap-x-5 max-bp992:pr-0 max-bp992:pb-10 max-bp992:after:top-14 max-bp992:after:right-auto max-bp992:after:bottom-0 max-bp992:after:left-7 max-bp992:after:h-auto max-bp992:after:w-px max-bp992:last:pb-0"
            >
              <span className="flex size-14 items-center justify-center rounded-full border border-accent bg-canvas font-display text-h4 text-heading-em italic">
                {i + 1}
              </span>
              <div className="mt-7 max-bp992:mt-2.5">
                <p className="type-eyebrow">Step {i + 1}</p>
                <h3 className="mt-3 type-h3 max-bp1200:type-h4 max-bp992:type-h3 max-bp576:type-h4">
                  {title}
                </h3>
                <p className="mt-3 max-w-md type-body">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-[clamp(3.5rem,2.5rem+3vw,6rem)] grid grid-cols-12 overflow-hidden rounded-card">
          <div className="relative col-span-5 min-h-[26rem] max-bp992:col-span-12 max-bp992:aspect-video max-bp992:min-h-0 max-bp576:aspect-4/3">
            <Image
              src={patientMirror}
              alt="Dentist examining a smiling patient in the treatment chair"
              fill
              placeholder="blur"
              sizes="(max-width: 991px) 92vw, 40vw"
              className="object-cover"
              style={{ objectPosition: "55% 40%" }}
            />
          </div>

          <div className="col-span-7 flex flex-col justify-center p-[clamp(1.75rem,1rem+3vw,4.5rem)] theme-brand max-bp992:col-span-12">
            <p className="type-eyebrow">Before you come in</p>
            <h3 className="mt-4 type-h3">Bring these to your first visit</h3>
            <ul className="mt-8 grid grid-cols-2 gap-x-10 gap-y-5 max-bp576:grid-cols-1">
              {bring.map((b) => (
                <li key={b} className="flex items-start gap-3.5 text-body text-ink">
                  <span
                    aria-hidden
                    className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-white"
                  >
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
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
