import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/config/site";
import { entriesIn, type GroupKey } from "@/content/site-map";
import { CurrentYear } from "./current-year";
import { Wordmark } from "./wordmark";

const treatments: { title: string; key: GroupKey }[] = [
  { title: "Dental implants", key: "implants" },
  { title: "General dentistry", key: "general" },
  { title: "Cosmetic & specialty", key: "cosmetic" },
];

/**
 * Footer: centred wordmark and the practice menu, the full treatment directory in three
 * hairline-divided columns, the contact line, then the legal bar.
 */
export function Footer() {
  const menu = [...entriesIn("about"), ...entriesIn("patients")];

  return (
    <footer className="deco deco-gold deco-smile-tr theme-brand">
      <div className="container-site flex flex-col items-center pt-[clamp(3.5rem,3rem+3vw,6rem)] pb-[clamp(3rem,2.5rem+2vw,4.5rem)]">
        <Wordmark size="lg" tone="light" />

        <nav aria-label="Practice" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-1 max-bp576:gap-x-5">
            {menu.map((e) => (
              <li key={e.slug}>
                <Link
                  href={`/${e.slug}`}
                  className="inline-flex min-h-11 items-center text-body text-ink transition-colors hover:text-heading-em"
                >
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav
          aria-label="Treatments"
          className="mt-[clamp(2.5rem,2rem+2vw,4rem)] grid w-full grid-cols-3 border-y border-line max-bp1024:grid-cols-1"
        >
          {treatments.map(({ title, key }, i) => (
            <div
              key={key}
              className="px-[clamp(1.25rem,0.75rem+1.5vw,2.5rem)] py-[clamp(1.75rem,1.5rem+1vw,2.5rem)] max-bp1024:px-0 [&+&]:border-l [&+&]:border-line max-bp1024:[&+&]:border-t max-bp1024:[&+&]:border-l-0"
            >
              <p className="flex items-baseline gap-2.5">
                <span className="font-display text-small text-heading-em italic tabular-nums">
                  0{i + 1}
                </span>
                <span className="type-eyebrow">{title}</span>
              </p>
              <ul className="mt-4 columns-2 gap-x-6 max-bp390:columns-1">
                {entriesIn(key).map((e) => (
                  <li key={e.slug} className="break-inside-avoid">
                    <Link
                      href={`/${e.slug}`}
                      className="inline-flex min-h-10 items-center text-small text-copy transition-colors hover:text-ink"
                    >
                      {e.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <address className="mt-[clamp(2rem,1.5rem+1.5vw,3rem)] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-body text-copy not-italic">
          <a href={site.location.mapsUrl} target="_blank" rel="noopener" className="hover:text-ink">
            {site.location.street}, {site.location.city}, {site.location.region}{" "}
            {site.location.postalCode}
          </a>
          <span aria-hidden className="size-1 rotate-45 bg-accent max-bp576:hidden" />
          <a
            href={site.phoneHref}
            className="font-semibold text-ink tabular-nums hover:text-heading-em"
          >
            {site.contact.phone}
          </a>
        </address>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex items-center justify-between gap-x-8 gap-y-3 py-6 text-caption text-copy max-bp768:flex-col max-bp768:items-center max-bp768:pb-24 max-bp768:text-center">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p>Educational content only. It does not replace an in-person dental examination.</p>
          <a
            href="#main"
            className="inline-flex min-h-10 items-center gap-2 font-semibold text-ink hover:text-heading-em"
          >
            Back to top <ArrowUp aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
