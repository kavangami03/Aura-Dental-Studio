import Image from "next/image";
import { ArrowDown, CalendarCheck, Check, Phone } from "lucide-react";
import featurePhoto from "@/assets/images/stock/offers-new-patient.jpg";
import { offers } from "@/content/offers";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CtaVisit } from "@/components/page/cta-visit";

const allConfirmed = offers.every((o) => o.confirmed);

export const metadata = pageMetadata({
  title: "Special Offers in Feasterville, PA",
  description: `Dental specials at ${site.name} in Feasterville, PA: new patient exam and cleaning, emergency exams, take-home whitening and free consultations.`,
  path: "/special-offers",
  // Kept out of search results until the practice confirms every offer (content/offers.ts).
  noindex: !allConfirmed,
});

const [featured, ...others] = offers;

/** A price with a small raised dollar sign ("$99"); words such as "Free" are shown as they are. */
function Price({ value, sign = "text-eyebrow" }: { value: string; sign?: string }) {
  if (!value.startsWith("$")) return value;
  return (
    <>
      <span className={`mt-[0.12em] mr-0.5 text-[0.45em] leading-none ${sign}`}>$</span>
      {value.slice(1)}
    </>
  );
}

/**
 * Special Offers: a centred hero with every price as a jump link, then the New Patient Special as a navy feature banner
 * beside a photo, then the other offers as full-width price rows (big price · what it is ·
 * what's included · button) divided by hairlines. Everything is visible; no cards grid.
 */
export default function SpecialOffersPage() {
  return (
    <>
      {/* Offers hero: centred headline, then every price as a jump link to its offer. */}
      <section className="border-b border-line section-sm">
        <div className="container-site">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <Eyebrow center>Patient specials · Feasterville, PA</Eyebrow>
            <h1 className="mt-5 type-h1">
              Special <em className="text-heading-em">offers</em>
            </h1>
            <p className="mt-5 type-lead max-w-3xl">
              Good dental care should feel within reach. These specials make it easier to get a
              checkup, a second opinion or a brighter smile. Mention the offer when you call or
              request a visit.
            </p>
          </div>

          <nav aria-label="Offers on this page" className="mx-auto mt-10 max-w-6xl">
            {/* A strip of tickets: dashed perforations with punched notches between the prices. */}
            <ul className="grid grid-cols-4 overflow-hidden rounded-card border border-line bg-surface shadow-card max-bp768:grid-cols-2">
              {offers.map((o, i) => (
                <li
                  key={o.title}
                  className="relative border-dashed border-line-strong max-bp768:before:hidden! max-bp768:after:hidden! [&:not(:first-child)]:border-l-2 [&:not(:first-child)]:before:absolute [&:not(:first-child)]:before:-top-3 [&:not(:first-child)]:before:-left-[0.8125rem] [&:not(:first-child)]:before:z-10 [&:not(:first-child)]:before:size-6 [&:not(:first-child)]:before:rounded-full [&:not(:first-child)]:before:border [&:not(:first-child)]:before:border-line [&:not(:first-child)]:before:bg-canvas [&:not(:first-child)]:after:absolute [&:not(:first-child)]:after:-bottom-3 [&:not(:first-child)]:after:-left-[0.8125rem] [&:not(:first-child)]:after:z-10 [&:not(:first-child)]:after:size-6 [&:not(:first-child)]:after:rounded-full [&:not(:first-child)]:after:border [&:not(:first-child)]:after:border-line [&:not(:first-child)]:after:bg-canvas max-bp768:[&:nth-child(3)]:border-l-0 max-bp768:[&:nth-child(n+3)]:border-t-2"
                >
                  <a
                    href={`#offer-${i + 1}`}
                    className="group flex h-full flex-col items-center justify-center bg-surface px-4 pt-6 pb-5 text-center transition-colors duration-500 ease-out-expo hover:theme-brand"
                  >
                    <span className="type-eyebrow text-eyebrow tabular-nums">
                      Offer {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-3 flex items-start font-display text-[clamp(2.75rem,2rem+2.25vw,4.25rem)] leading-none text-primary">
                      <Price value={o.value} />
                    </span>
                    <span className="mt-3 type-small font-semibold text-ink">{o.title}</span>
                    <span className="mt-1 type-small text-muted">{o.valueNote}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 border-b border-accent pb-0.5 text-caption font-semibold tracking-[0.1em] text-ink uppercase">
                      See offer
                      <ArrowDown
                        aria-hidden
                        className="size-3.5 text-accent transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="section-sm">
        <div className="container-site">
          {/* Featured offer */}
          <article
            id="offer-1"
            className="grid scroll-mt-header grid-cols-12 overflow-hidden rounded-card theme-brand"
          >
            <div className="col-span-7 p-[clamp(1.75rem,1rem+2.5vw,4rem)] max-bp1024:order-2 max-bp1024:col-span-12">
              <p className="type-eyebrow text-eyebrow">Featured offer · New patients</p>
              <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-2">
                <span className="flex items-start font-display text-[clamp(4rem,2.75rem+4vw,7rem)] leading-[0.85] text-eyebrow">
                  <Price value={featured.value} sign="text-copy" />
                </span>
                <div className="pb-1">
                  <h2 className="type-h3">{featured.title}</h2>
                  <p className="mt-1 type-small text-copy">{featured.valueNote}</p>
                </div>
              </div>
              <p className="mt-6 type-lead max-w-[38rem]">{featured.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {featured.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 type-body text-ink">
                    <Check aria-hidden className="size-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href="/contact">
                  Request this offer <CalendarCheck aria-hidden />
                </Button>
                <a
                  href={site.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink hover:text-heading-em"
                >
                  <Phone aria-hidden className="size-4 text-accent" />
                  {site.contact.phone}
                </a>
              </div>
            </div>
            <figure className="relative col-span-5 min-h-[22rem] max-bp1024:order-1 max-bp1024:col-span-12 max-bp1024:aspect-[21/9] max-bp1024:min-h-0 max-bp576:aspect-[4/3]">
              <Image
                src={featurePhoto}
                alt="Dentist chatting with a smiling patient in the dental chair"
                fill
                placeholder="blur"
                sizes="(max-width: 1023px) 92vw, 40vw"
                className="object-cover"
              />
            </figure>
          </article>

          {/* The other offers as price rows */}
          <ol className="mt-[clamp(2rem,1.5rem+1.5vw,3.5rem)] border-t border-line">
            {others.map((o, i) => (
              <li
                key={o.title}
                id={`offer-${i + 2}`}
                className="grid scroll-mt-header grid-cols-[minmax(7rem,11rem)_minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-x-[clamp(1.25rem,0.5rem+2vw,3.5rem)] gap-y-4 border-b border-line py-[clamp(1.5rem,1rem+1.25vw,2.5rem)] max-bp1200:grid-cols-[minmax(6rem,9rem)_minmax(0,1fr)_auto] max-bp768:grid-cols-[auto_minmax(0,1fr)] max-bp768:items-start max-bp576:grid-cols-1 max-bp576:gap-y-3"
              >
                <div className="max-bp768:row-span-1">
                  <span className="flex items-start font-display text-[clamp(2.75rem,2rem+2.25vw,4.25rem)] leading-none text-primary">
                    <Price value={o.value} />
                  </span>
                </div>
                <div>
                  <h2 className="type-h4">{o.title}</h2>
                  <p className="mt-2 type-body">{o.summary}</p>
                </div>
                <div className="max-bp1200:col-span-1 max-bp1200:col-start-2 max-bp1200:row-start-2 max-bp768:col-span-full max-bp768:col-start-1 max-bp768:row-start-auto">
                  <ul className="space-y-1.5">
                    {o.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 type-body text-ink">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {o.finePrint && <p className="mt-2 type-small text-muted">{o.finePrint}</p>}
                </div>
                <div className="max-bp1200:col-start-3 max-bp1200:row-span-2 max-bp1200:row-start-1 max-bp768:col-span-full max-bp768:col-start-1 max-bp768:row-span-1 max-bp768:row-start-auto">
                  <Button href="/contact" size="sm">
                    Request
                  </Button>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-center type-small text-muted max-bp768:text-body">
            Please mention the offer when you book, and call us to check that it applies to you.
          </p>
        </div>
      </section>

      <CtaVisit title="Ready to use an offer?" />
    </>
  );
}
