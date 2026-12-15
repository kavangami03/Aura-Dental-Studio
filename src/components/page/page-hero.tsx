import Image from "next/image";
import Link from "next/link";
import { ArrowDown, MapPin, Phone, Stethoscope } from "lucide-react";
import { site } from "@/config/site";
import { caseAlt, categoryLabel } from "@/content/cases";
import { heroCase, type PageEntry } from "@/content/site-map";
import type { PageContent } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArchLines, Seal } from "@/components/graphics/seal";
import { Breadcrumbs } from "./breadcrumbs";

const PLACE = " in Feasterville, PA";

/** Splits "X in Feasterville, PA" so the place renders as the italic accent. */
export function HeadingWithPlace({ text }: { text: string }) {
  if (!text.endsWith(PLACE)) return <>{text}</>;
  return (
    <>
      {text.slice(0, -PLACE.length)} <em>in Feasterville, PA</em>
    </>
  );
}

type Jump = { href: string; label: string };

/**
 * Inner-page hero. Copy on the canvas; a navy panel bleeding to the right edge holds the
 * page's photo (stock or a real case) in the arch frame with an offset outline and the seal;
 * an "at a glance" card overlaps the panel's edge. The image is the LCP: priority, never
 * animated.
 */
export function PageHero({
  entry,
  page,
  jumps = [],
}: {
  entry: PageEntry;
  page: PageContent;
  jumps?: Jump[];
}) {
  const c = heroCase(entry);
  const photo = "photo" in entry.hero ? entry.hero.photo : undefined;
  const sizes = "(max-width: 575px) 85vw, (max-width: 1023px) 70vw, 32vw";
  const hasResults = jumps.some((j) => j.href === "#results");
  const arch = Boolean(photo) || (c?.kind === "pair" && c.view === "face");

  return (
    <section className="deco deco-smile-bl pt-8 pb-section-sm max-bp1024:pt-6">
      <div
        aria-hidden
        className="absolute top-0 right-0 bottom-[calc(var(--spacing-section-sm)+4rem)] w-[max(40%,calc(50%-var(--container-site)/2+var(--container-site)*0.4))] overflow-hidden rounded-bl-[clamp(4rem,2rem+6vw,10rem)] theme-brand max-bp1024:hidden"
      >
        <ArchLines className="absolute -right-20 -bottom-6 h-[90%] text-line" count={4} />
      </div>

      <div className="relative container-site grid grid-cols-12 items-center gap-x-grid gap-y-14">
        <div className="col-span-7 pr-[clamp(0rem,-2rem+4vw,4rem)] max-bp1024:col-span-12 max-bp1024:pr-0">
          <Breadcrumbs label={page.crumb} path={`/${page.slug}`} />
          <Eyebrow className="mt-10 max-bp1024:mt-8">Aura Dental Studio · Feasterville, PA</Eyebrow>
          <h1 className="mt-5 max-w-[16ch] type-h1">
            <HeadingWithPlace text={page.h1} />
          </h1>
          <p className="mt-6 type-lead max-w-[40rem]">{page.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={site.phoneHref} size="lg">
              <Phone aria-hidden />
              Call {site.contact.phone}
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact our office
            </Button>
          </div>
          {jumps.length > 0 && (
            <nav aria-label="On this page" className="mt-11 border-t border-line pt-6">
              <p className="text-caption font-semibold tracking-[0.14em] text-muted uppercase">
                On this page
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {jumps.map((j) => (
                  <li key={j.href}>
                    <Link
                      href={j.href}
                      className="chip-fx inline-flex min-h-10 items-center gap-1.5 rounded-btn border border-line-strong px-4 text-small text-ink transition-colors duration-300 [--fx-fill:var(--color-primary)] hover:border-primary hover:text-on-primary"
                    >
                      <ArrowDown aria-hidden className="size-3.5" />
                      {j.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="relative col-span-5 max-bp1024:col-span-12">
          <div
            aria-hidden
            className="absolute -inset-x-[var(--spacing-gutter)] -inset-y-10 hidden theme-brand max-bp1024:block"
          >
            <ArchLines className="absolute -right-16 bottom-0 h-full text-line" count={4} />
          </div>

          <div className="relative mx-auto w-full max-w-[32rem] pt-6 pb-24 max-bp1024:pb-4">
            <figure className={arch ? "relative mx-auto w-[86%] max-bp576:w-[88%]" : "relative"}>
              <div
                aria-hidden
                className={`absolute inset-0 translate-x-5 -translate-y-5 border border-on-primary/40 max-bp576:translate-x-3 max-bp576:-translate-y-3 ${
                  arch ? "rounded-arch" : "rounded-card"
                }`}
              />
              {photo && (
                <div className="relative aspect-4/5 overflow-hidden rounded-arch bg-surface-2">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority
                    sizes={sizes}
                    placeholder="blur"
                    className="object-cover"
                    style={{ objectPosition: photo.position ?? "50% 50%" }}
                  />
                </div>
              )}
              {c && (
                <>
                  <div
                    className={
                      arch
                        ? "relative aspect-4/5 overflow-hidden rounded-arch bg-surface-2"
                        : "relative overflow-hidden rounded-card bg-surface-2"
                    }
                  >
                    {c.kind === "pair" ? (
                      <Image
                        src={c.after}
                        alt={caseAlt(c, "after")}
                        priority
                        sizes={sizes}
                        placeholder="blur"
                        className={arch ? "size-full object-cover" : "h-auto w-full"}
                      />
                    ) : (
                      <Image
                        src={c.image}
                        alt={caseAlt(c)}
                        priority
                        sizes={sizes}
                        placeholder="blur"
                        className="h-auto w-full"
                      />
                    )}
                  </div>
                  <figcaption className="absolute -bottom-20 -left-[clamp(2rem,-6rem+10vw,6rem)] z-10 flex w-[19rem] flex-col gap-1 rounded-card border border-line bg-surface p-5 shadow-lift max-bp1300:-left-4 max-bp1024:static max-bp1024:mt-6 max-bp1024:w-full">
                    <span className="type-eyebrow">Real patient</span>
                    <span className="text-body font-semibold text-ink">
                      {categoryLabel[c.category]}
                      {c.kind === "pair" ? ", after treatment" : ", before and after"}
                    </span>
                    {hasResults && (
                      <a
                        href="#results"
                        className="mt-1 inline-flex min-h-8 items-center gap-1 self-start text-small text-copy underline-offset-4 hover:text-ink hover:underline"
                      >
                        See before &amp; after <ArrowDown aria-hidden className="size-3.5" />
                      </a>
                    )}
                  </figcaption>
                </>
              )}
            </figure>

            <Seal
              id="page-seal"
              text="Aura Dental Studio · Feasterville, PA · "
              spin
              className={`absolute size-[clamp(5.5rem,4.5rem+2.5vw,7.5rem)] bg-canvas text-primary-ink shadow-lift ${
                arch
                  ? "top-[12%] -left-[2%] max-bp576:top-2 max-bp576:-left-1"
                  : "-top-6 -left-6 max-bp576:-top-4 max-bp576:-left-2"
              }`}
            >
              <span className="font-display text-[1.875rem] leading-none text-heading-em italic">
                A
              </span>
            </Seal>

            {!c && (
              <dl className="absolute bottom-0 -left-[clamp(2rem,-6rem+10vw,6rem)] w-[19rem] rounded-card border border-line bg-surface p-5 shadow-lift max-bp1300:left-0 max-bp1024:hidden">
                <div className="flex gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-eyebrow" />
                  <div>
                    <dt className="type-eyebrow">Visit</dt>
                    <dd className="mt-1 text-small text-ink">
                      {site.location.street}, {site.location.city}
                    </dd>
                  </div>
                </div>
                <div className="mt-4 flex gap-3 border-t border-line pt-4">
                  <Stethoscope aria-hidden className="mt-0.5 size-4 shrink-0 text-eyebrow" />
                  <div>
                    <dt className="type-eyebrow">Your dentists</dt>
                    <dd className="mt-1 text-small text-ink">Dr. Aarti Lala · Dr. Krunal Patel</dd>
                  </div>
                </div>
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
