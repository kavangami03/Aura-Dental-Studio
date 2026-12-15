import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import aboutConsultation from "@/assets/images/stock/about-consultation.jpg";
import { site } from "@/config/site";
import { Eyebrow } from "@/components/ui/eyebrow";

const scope = [
  { href: "/family-dentistry", label: "Exams, cleanings & family dentistry" },
  { href: "/dental-crowns", label: "Crowns, root canals & dentures" },
  { href: "/porcelain-veneers", label: "Veneers, whitening & clear aligners" },
  { href: "/dental-implants", label: "Single-tooth to full-arch implants" },
];

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .replace(/,.*$/, "")
    .split(" ")
    .map((w) => w[0])
    .join("");

/**
 * Welcome: who the practice is and who you will see. Editorial header (heading left, intro
 * right), then a photo paired with a navy card carrying the practice's own philosophy and the
 * two dentists, then a numbered strip of what the practice treats.
 */
export function Welcome() {
  return (
    <section className="deco deco-letter-r section">
      <div className="container-site">
        {/* Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>Welcome to Aura Dental Studio</Eyebrow>
          <h2 className="mt-5 type-h2">
            Good dentistry starts with <em>a conversation</em>
          </h2>
          <p className="mt-5 max-w-2xl type-body">
            Aura Dental Studio brings everyday and advanced dentistry together at one practice on
            West Street Road in Feasterville, so the team that knows your history can guide your
            next step, whether that is a routine cleaning or a new smile.
          </p>
        </div>

        {/* Photo + approach card */}
        <div className="mt-[clamp(2.5rem,2rem+2vw,4rem)] grid grid-cols-12 gap-grid">
          <figure className="relative col-span-7 min-h-[clamp(22rem,18rem+12vw,36rem)] overflow-hidden rounded-card bg-surface-2 max-bp1024:col-span-12 max-bp1024:aspect-16/10 max-bp1024:min-h-0 max-bp576:aspect-4/3">
            <Image
              src={aboutConsultation}
              alt="Dentist showing a patient her X-ray on a tablet at the front desk"
              fill
              placeholder="blur"
              sizes="(max-width: 1023px) 92vw, 56vw"
              className="object-cover"
              style={{ objectPosition: "35% 45%" }}
            />
            <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-small font-semibold text-ink">
              <MapPin aria-hidden className="size-4 text-eyebrow" />
              {site.location.street}, {site.location.city}
            </figcaption>
          </figure>

          <div className="relative isolate col-span-5 flex flex-col overflow-hidden rounded-card p-[clamp(1.5rem,1rem+1.75vw,3rem)] theme-brand max-bp1024:col-span-12">
            <p className="type-eyebrow">Our approach</p>
            <blockquote className="mt-5 font-display text-h3 text-balance text-ink">
              “Our goal is to understand your concerns, explain your options clearly, and support{" "}
              <em className="text-heading-em">informed decisions</em> about your oral health.”
            </blockquote>

            <div className="mt-auto pt-10">
              <p className="type-eyebrow">Your dentists</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {site.dentists.map((d) => (
                  <li key={d.name} className="flex items-center gap-4 py-4">
                    <span
                      aria-hidden
                      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent font-display text-h6 text-[var(--color-brand-900)] italic"
                    >
                      {initials(d.name)}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="font-display text-h5 leading-tight text-ink">{d.name}</span>
                      <span className="mt-1 text-small text-copy">{d.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/meet-our-dentists"
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current"
              >
                Meet our dentists <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scope strip */}
        <ul className="mt-[clamp(2rem,1.5rem+1.5vw,3rem)] grid grid-cols-4 gap-px border-y border-line bg-line max-bp1024:grid-cols-2 max-bp576:grid-cols-1">
          {scope.map(({ href, label }, i) => (
            <li key={href} className="flex bg-canvas">
              <Link
                href={href}
                className="group flex w-full items-start justify-between gap-4 px-[clamp(1rem,0.75rem+1vw,1.75rem)] py-[clamp(1.25rem,1rem+0.75vw,1.75rem)] transition-colors hover:bg-surface max-bp576:px-0"
              >
                <span className="flex flex-col gap-3">
                  <span className="font-display text-h6 text-accent italic tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="font-display text-h6 text-balance text-ink">{label}</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
