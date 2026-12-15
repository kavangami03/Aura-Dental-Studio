import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Images,
  MessagesSquare,
  ReceiptText,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import patientSmile from "@/assets/images/stock/contact-patient-smile.jpg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Seal } from "@/components/graphics/seal";

type Reason = { icon: LucideIcon; title: string; text: string; href: string; link: string };

/** Reasons drawn from the practice's own approach and services; no invented numbers or awards. */
const reasons: Reason[] = [
  {
    icon: Stethoscope,
    title: "Everyday and advanced care, one practice",
    text: "Cleanings, checkups, crowns, root canals, cosmetic care and full-arch implants, all in Feasterville. No starting over with someone new.",
    href: "/our-services",
    link: "See all services",
  },
  {
    icon: MessagesSquare,
    title: "Options explained, never rushed",
    text: "Your dentist explains whether treatment is appropriate, the reasonable alternatives, and the benefits and risks of each, so the decision stays yours.",
    href: "/meet-our-dentists",
    link: "Our approach",
  },
  {
    icon: ReceiptText,
    title: "A clear estimate before you begin",
    text: "When treatment is recommended, you receive a personalized estimate first, and we help you understand what to ask your insurer.",
    href: "/financing",
    link: "Insurance & financing",
  },
  {
    icon: Images,
    title: "Results you can actually see",
    text: "Our smile gallery shows real Aura patients before and after implant, makeover, crown and whitening treatment. Individual results vary.",
    href: "/smile-gallery",
    link: "Open the smile gallery",
  },
];

function ReasonItem({ r, n }: { r: Reason; n: number }) {
  const Icon = r.icon;
  return (
    <li className="border-t border-line-strong">
      <Link
        href={r.href}
        className="group flex h-full flex-col gap-4 pt-[clamp(1.5rem,1.25rem+0.75vw,2rem)] pb-2"
      >
        <span className="flex items-center justify-between">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent-100 text-[var(--color-brand-900)] transition-colors duration-300 group-hover:bg-accent">
            <Icon aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <span
            aria-hidden
            className="font-display text-h4 text-accent italic tabular-nums transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
          >
            {String(n).padStart(2, "0")}
          </span>
        </span>
        <h3 className="font-display text-h4 leading-tight text-balance text-ink transition-colors group-hover:text-heading-em">
          {r.title}
        </h3>
        <p className="type-body">{r.text}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-1 text-small font-semibold text-ink">
          <span className="underline decoration-line-strong underline-offset-4 transition-colors group-hover:decoration-current">
            {r.link}
          </span>
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </Link>
    </li>
  );
}

/**
 * Why Aura: centred header, then a three-column composition. Two reasons on each side frame a
 * tall arch photo (the site's arch device) carrying a circular-text seal. Every reason is one
 * link to its proof page. ≤1199px: the photo moves on top and the reasons form a 2×2 grid;
 * ≤575px: one column.
 */
export function WhyAura() {
  const left = reasons.slice(0, 2);
  const right = reasons.slice(2);
  return (
    <section className="deco deco-smile-tr section">
      <div className="container-site">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>Why patients choose Aura</Eyebrow>
          <h2 className="mt-5 type-h2">
            Clear answers, <em>thoughtful care</em>
          </h2>
          <p className="mt-5 max-w-2xl type-body">
            Choosing a dentist is about trust. Here is what you can expect from every visit to our
            studio, whatever brings you in.
          </p>
        </div>

        <div
          data-reveal-stagger
          className="mt-[clamp(2.5rem,2rem+2.5vw,4.5rem)] grid grid-cols-12 items-stretch gap-x-grid gap-y-10"
        >
          <ul className="col-span-4 flex flex-col justify-between gap-10 max-bp1200:order-2 max-bp1200:col-span-6 max-bp576:col-span-12">
            {left.map((r, i) => (
              <ReasonItem key={r.title} r={r} n={i + 1} />
            ))}
          </ul>

          <figure className="relative col-span-4 max-bp1200:order-1 max-bp1200:col-span-12 max-bp1200:mb-8">
            <div className="relative aspect-[3/4] h-full min-h-[30rem] overflow-hidden rounded-arch bg-surface-2 max-bp1200:aspect-[16/9] max-bp1200:h-auto max-bp1200:min-h-0 max-bp768:aspect-[4/3]">
              <Image
                src={patientSmile}
                alt="Patient in the dental chair smiling at her teeth in a hand mirror"
                fill
                placeholder="blur"
                sizes="(max-width: 1199px) 92vw, 30vw"
                className="object-cover object-[72%_40%]"
              />
            </div>
            <Seal
              id="why-aura-seal"
              text="Clear answers · Thoughtful care · Aura Dental Studio · "
              spin
              className="absolute -bottom-8 left-1/2 size-32 -translate-x-1/2 border-4 border-canvas bg-primary text-on-primary max-bp768:size-28"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-9 text-accent">
                <path d="M3 9c4 6 14 6 18 0c-4 3-14 3-18 0z" fill="currentColor" />
              </svg>
            </Seal>
          </figure>

          <ul className="col-span-4 flex flex-col justify-between gap-10 max-bp1200:order-3 max-bp1200:col-span-6 max-bp576:col-span-12">
            {right.map((r, i) => (
              <ReasonItem key={r.title} r={r} n={i + 3} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
