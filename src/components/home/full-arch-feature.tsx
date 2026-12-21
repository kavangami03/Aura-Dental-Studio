import Image from "next/image";
import { ArrowUpRight, CalendarCheck, Check } from "lucide-react";
import implantModel from "@/assets/images/stock/implant-model.jpg";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

/* Tags and steps restate the dental implants page ("Who May Be a Candidate?" and
   "How Implant Treatment Works"), so the home page adds no new clinical claims. */
const tags = [
  { label: "Gum health", pos: "left-[5%] top-[8%]" },
  { label: "Bone quantity & quality", pos: "right-[5%] top-[24%]" },
  { label: "Medical history", pos: "left-[5%] top-[46%]" },
  { label: "Oral hygiene", pos: "right-[5%] top-[62%]" },
] as const;

const steps = [
  "Consultation & exam",
  "Imaging when needed",
  "Individual plan",
  "Implant placement",
  "Healing period",
  "Final restoration",
] as const;

/**
 * "Am I a good candidate for implants?" (as on the reference site). Left: an implant model
 * photo with the evaluation factors pinned on it as tags (they drop below the photo on
 * phones). Right: the question, the six treatment steps as a numbered index, and the CTA.
 */
export function FullArchFeature() {
  return (
    <section className="section theme-brand">
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-10">
        <div className="col-span-6 max-bp1200:col-span-12">
          <div className="relative overflow-hidden rounded-card bg-surface-2 theme-light">
            <Image
              src={implantModel}
              alt="Model of a dental implant set in the jaw between two natural teeth"
              sizes="(max-width: 1199px) 92vw, 46vw"
              placeholder="blur"
              className="aspect-[4/3] h-auto w-full object-cover max-bp576:aspect-[5/4]"
              style={{ objectPosition: "55% 50%" }}
            />
            <ul aria-label="What your evaluation looks at" className="max-bp768:hidden">
              {tags.map((t) => (
                <li
                  key={t.label}
                  className={cn(
                    "absolute flex items-center gap-2 rounded-full bg-canvas/95 py-2 pr-4 pl-2 text-small font-medium text-ink shadow-card",
                    t.pos,
                  )}
                >
                  <span
                    aria-hidden
                    className="grid size-6 place-items-center rounded-full bg-primary text-on-primary"
                  >
                    <Check className="size-3.5" />
                  </span>
                  {t.label}
                </li>
              ))}
            </ul>
            <p className="absolute right-[5%] bottom-[6%] left-[5%] max-w-sm rounded-card bg-primary p-4 text-small text-on-primary max-bp768:static max-bp768:max-w-none max-bp768:rounded-none">
              <span className="block text-caption font-semibold tracking-[0.14em] text-accent uppercase">
                Before an implant
              </span>
              <span className="mt-1 block">
                Some patients need gum disease treatment or bone augmentation first.
              </span>
            </p>
          </div>
          <ul
            aria-label="What your evaluation looks at"
            className="mt-4 hidden flex-wrap gap-2 max-bp768:flex"
          >
            {tags.map((t) => (
              <li
                key={t.label}
                className="flex items-center gap-2 rounded-full border border-line py-1.5 pr-3.5 pl-1.5 text-small text-ink"
              >
                <span
                  aria-hidden
                  className="grid size-6 place-items-center rounded-full bg-accent text-primary"
                >
                  <Check className="size-3.5" />
                </span>
                {t.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-6 col-start-7 pl-10 max-bp1400:pl-4 max-bp1200:col-span-12 max-bp1200:col-start-1 max-bp1200:pl-0">
          <Eyebrow>Dental implants</Eyebrow>
          <h2 className="mt-5 type-h2">
            Am I a good candidate for <em>dental implants?</em>
          </h2>
          <p className="mt-5 type-body">
            Your consultation looks at your gums, bone, medical history, medications, smoking, oral
            hygiene and goals before any plan is made.
          </p>

          <ol className="mt-8 grid grid-cols-2 gap-x-grid border-t border-line max-bp481:grid-cols-1">
            {steps.map((s, i) => (
              <li
                key={s}
                className="flex min-h-14 items-center gap-4 border-b border-line text-body text-ink"
              >
                <span
                  aria-hidden
                  className="w-10 shrink-0 font-display text-h5 whitespace-nowrap text-heading-em italic tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-3 type-small">Treatment stages and timing vary.</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/dental-implant-consultation">
              Book a consultation <CalendarCheck aria-hidden />
            </Button>
            <Button href="/dental-implants" variant="outline">
              About dental implants <ArrowUpRight aria-hidden />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
