import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, MapPin } from "lucide-react";
import aboutConsultation from "@/assets/images/stock/about-consultation.jpg";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .replace(/,.*$/, "")
    .split(" ")
    .map((w) => w[0])
    .join("");

/**
 * Intro (the reference site's two-column "your dentist in town" block): copy, an insurance
 * line and two actions on the left; the practice photo on the right with a card naming the two
 * dentists overlapping its corner.
 */
export function Welcome() {
  return (
    <section className="deco deco-letter-r section">
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-14">
        <div className="col-span-5 max-bp1200:col-span-6 max-bp1024:col-span-12">
          <Eyebrow>Welcome to {site.name}</Eyebrow>
          <h2 className="mt-5 type-h2">
            Your family &amp; implant dentist in <em>Feasterville, PA</em>
          </h2>
          <p className="mt-6 type-body">
            {site.name} brings everyday and advanced dentistry together at one practice on West
            Street Road, so the team that knows your history can guide your next step, whether that
            is a routine cleaning, a repair or a brand‑new smile.
          </p>
          <p className="mt-4 type-body">
            Every visit starts with a conversation. We listen to your concerns, explain your options
            in plain language and help you make informed decisions about your oral health.
          </p>
          <p className="mt-6 border-l-2 border-accent pl-4 text-body font-semibold text-ink">
            Questions about insurance or payment options?{" "}
            <Link
              href="/financing"
              className="inline-flex items-center gap-1 text-link underline underline-offset-4 hover:no-underline"
            >
              Learn more <ArrowRight aria-hidden className="size-4" />
            </Link>
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/about" size="lg">
              About our practice
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Request appointment <CalendarCheck aria-hidden />
            </Button>
          </div>
        </div>

        <div className="relative col-span-6 col-start-7 max-bp1200:col-span-6 max-bp1024:col-span-12 max-bp1024:col-start-1">
          <figure className="relative aspect-[3/2] overflow-hidden rounded-card bg-surface-2 max-bp1024:aspect-[16/10] max-bp576:aspect-[4/3]">
            <Image
              src={aboutConsultation}
              alt="Dentist showing a patient her X-ray on a tablet at the front desk"
              fill
              placeholder="blur"
              sizes="(max-width: 1023px) 92vw, 50vw"
              className="object-cover"
              style={{ objectPosition: "35% 45%" }}
            />
            <figcaption className="absolute top-5 right-5 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-small font-semibold text-ink max-bp576:top-3 max-bp576:right-3">
              <MapPin aria-hidden className="size-4 text-eyebrow" />
              {site.location.city}, {site.location.region}
            </figcaption>
          </figure>

          <div className="absolute -bottom-8 -left-8 w-[min(22rem,80%)] rounded-card border border-line bg-surface p-5 shadow-lift max-bp1024:relative max-bp1024:bottom-auto max-bp1024:left-auto max-bp1024:mx-4 max-bp1024:-mt-12 max-bp1024:w-auto">
            <p className="type-eyebrow">Your dentists</p>
            <ul className="mt-3 divide-y divide-line">
              {site.dentists.map((d) => (
                <li key={d.name}>
                  <Link
                    href={`/meet-our-dentists/${d.slug}`}
                    className="group flex min-h-11 items-center gap-3 py-3"
                  >
                    <span
                      aria-hidden
                      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-body text-on-primary italic"
                    >
                      {initials(d.name)}
                    </span>
                    <span className="flex-1 font-display text-h6 leading-tight text-ink transition-colors group-hover:text-heading-em">
                      {d.name}
                    </span>
                    <ArrowRight
                      aria-hidden
                      className="size-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/meet-our-dentists"
              className="mt-1 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current"
            >
              Meet the team <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
