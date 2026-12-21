import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowDown, CalendarCheck, MapPin, Phone, Stethoscope } from "lucide-react";
import { site } from "@/config/site";
import { caseAlt } from "@/content/cases";
import { heroCase, navTrail, type PageEntry } from "@/content/site-map";
import type { PageContent } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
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

/** The hero photo: the page's stock photo, or (legacy) a real case's after photo. */
function heroImage(entry: Pick<PageEntry, "hero">): {
  src: StaticImageData;
  alt: string;
  position: string;
} {
  if ("photo" in entry.hero) {
    const { src, alt, position } = entry.hero.photo;
    return { src, alt, position: position ?? "50% 40%" };
  }
  const c = heroCase(entry)!;
  return c.kind === "pair"
    ? { src: c.after, alt: caseAlt(c, "after"), position: "50% 35%" }
    : { src: c.image, alt: caseAlt(c), position: "50% 50%" };
}

/**
 * Inner-page hero: full photo background. The section is navy; the page photo fills the right
 * ~70% to the screen edge and fades into the navy on its left so the white heading stays
 * readable. A white "visit / your dentists" card sits on the photo. Below 1024px the photo
 * becomes a banner on top that fades down into the navy copy. The image is the LCP: priority,
 * never animated. Breadcrumbs render as JSON-LD only.
 */
export function PageHero({
  entry,
  page,
  jumps = [],
}: {
  entry: Pick<PageEntry, "hero">;
  page: Pick<PageContent, "slug" | "crumb" | "h1" | "lead">;
  jumps?: Jump[];
}) {
  const img = heroImage(entry);
  const trail = navTrail(`/${page.slug}`);
  const kicker = trail?.group ?? trail?.menu.label ?? "Family & Implant Dentistry";

  return (
    <section className="relative isolate flex min-h-[clamp(34rem,26rem+14vw,46rem)] items-center overflow-hidden theme-brand max-bp1024:block max-bp1024:min-h-0">
      <Breadcrumbs label={page.crumb} path={`/${page.slug}`} />

      <div className="absolute inset-y-0 right-0 -z-10 w-[70%] max-bp1024:relative max-bp1024:z-0 max-bp1024:aspect-[16/10] max-bp1024:w-full max-bp576:aspect-[4/3]">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          preload
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1023px) 100vw, 70vw"
          placeholder="blur"
          className="object-cover"
          style={{ objectPosition: img.position }}
        />
        {/* Readability shade: navy on the left fading to clear (bottom fade on small screens) */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-canvas)_0%,color-mix(in_oklab,var(--color-canvas)_70%,transparent)_30%,transparent_62%)] max-bp1024:bg-[linear-gradient(0deg,var(--color-canvas)_0%,transparent_45%)]"
        />
      </div>

      <div className="relative container-site py-[clamp(3rem,2rem+4vw,6.5rem)] max-bp1024:-mt-10 max-bp1024:pt-0 max-bp1024:pb-12">
        <div className="max-w-[40rem] max-bp1024:max-w-none">
          <Eyebrow>{kicker}</Eyebrow>
          <h1 className="mt-5 type-h1">
            <HeadingWithPlace text={page.h1} />
          </h1>
          <p className="mt-5 type-lead max-w-[36rem]">{page.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.phoneHref}>
              Call {site.contact.phone} <Phone aria-hidden />
            </Button>
            <Button href="/contact" variant="outline">
              Request appointment <CalendarCheck aria-hidden />
            </Button>
          </div>
          {jumps.length > 0 && (
            <nav
              aria-label="On this page"
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-4"
            >
              <p className="text-caption font-semibold tracking-[0.14em] text-eyebrow uppercase">
                On this page
              </p>
              <ul className="flex flex-wrap gap-x-5">
                {jumps.map((j) => (
                  <li key={j.href}>
                    <Link
                      href={j.href}
                      className="inline-flex min-h-11 items-center gap-1.5 text-small font-medium text-ink decoration-accent underline-offset-4 transition-colors duration-300 hover:text-heading-em hover:underline"
                    >
                      <ArrowDown aria-hidden className="size-3.5 text-eyebrow" />
                      {j.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>

      <dl className="absolute right-[max(var(--spacing-gutter),calc((100vw-var(--container-site))/2))] bottom-[clamp(1.5rem,1rem+1.5vw,3rem)] flex flex-col gap-3 rounded-card bg-canvas p-4 pr-6 theme-light shadow-lift max-bp1200:hidden">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
            <MapPin aria-hidden className="size-4" />
          </span>
          <div>
            <dt className="type-eyebrow">Visit</dt>
            <dd className="text-small text-ink">
              {site.location.street}, {site.location.city}
            </dd>
          </div>
        </div>
        <div className="flex items-center gap-3 border-t border-line pt-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
            <Stethoscope aria-hidden className="size-4" />
          </span>
          <div>
            <dt className="type-eyebrow">Your dentists</dt>
            <dd className="text-small text-ink">Dr. Aarti Lala · Dr. Krunal Patel</dd>
          </div>
        </div>
      </dl>
    </section>
  );
}
