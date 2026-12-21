import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/config/site";
import { entriesIn, type GroupKey } from "@/content/site-map";
import { CurrentYear } from "./current-year";
import { Wordmark } from "./wordmark";

const treatments: { title: string; key: GroupKey }[] = [
  { title: "Implant services", key: "implants" },
  { title: "Family dentistry", key: "general" },
  { title: "Cosmetic & specialty", key: "cosmetic" },
];

/**
 * Footer: centred wordmark and the practice menu (with the site map link), the main treatment
 * pages in three hairline-divided columns, the contact line, then the legal bar. The full list
 * of every page lives on /site-map.
 */
export function Footer() {
  const menu = [
    ...[...entriesIn("about"), ...entriesIn("patients")].map((e) => ({
      label: e.label,
      href: `/${e.slug}`,
    })),
    { label: "Site Map", href: "/site-map" },
  ];

  return (
    <footer className="deco deco-gold deco-smile-tr theme-brand">
      <div className="container-site flex flex-col items-center pt-[clamp(3.5rem,3rem+3vw,6rem)] pb-[clamp(1.25rem,1rem+0.75vw,1.75rem)]">
        <Wordmark size="lg" tone="light" />

        <nav aria-label="Practice" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-1 max-bp576:gap-x-5">
            {menu.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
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

        <address className="mt-[clamp(1.25rem,1rem+0.75vw,1.75rem)] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-body text-copy not-italic">
          <a
            href={site.location.mapsUrl}
            target="_blank"
            rel="noopener"
            className="decoration-accent underline-offset-4 transition-colors duration-300 hover:text-heading-em hover:underline"
          >
            {site.location.street}, {site.location.city}, {site.location.region}{" "}
            {site.location.postalCode}
          </a>
          <span aria-hidden className="size-1 rotate-45 bg-accent max-bp576:hidden" />
          <a
            href={site.phoneHref}
            className="font-semibold text-ink tabular-nums decoration-accent underline-offset-4 transition-colors duration-300 hover:text-heading-em hover:underline"
          >
            {site.contact.phone}
          </a>
          <span aria-hidden className="size-1 rotate-45 bg-accent max-bp576:hidden" />
          <a
            href={`mailto:${site.contact.email}`}
            className="decoration-accent underline-offset-4 transition-colors duration-300 hover:text-heading-em hover:underline"
          >
            {site.contact.email}
          </a>
        </address>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex items-center justify-between gap-x-8 gap-y-3 py-6 text-caption text-copy max-bp768:flex-col max-bp768:items-center max-bp768:pb-24 max-bp768:text-center">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p>
            Designed &amp; developed by{" "}
            <a
              href="https://softqubes.com/"
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-10 items-center font-semibold text-ink decoration-accent underline-offset-4 hover:text-heading-em hover:underline"
            >
              SoftQubes Technologies
            </a>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6">
            {[
              ["/privacy-policy", "Privacy"],
              ["/accessibility", "Accessibility"],
              ["/terms-and-conditions", "Terms"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-10 items-center font-semibold text-ink hover:text-heading-em"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/site-map"
              className="inline-flex min-h-10 items-center font-semibold text-ink hover:text-heading-em"
            >
              Site Map
            </Link>
            <a
              href="#main"
              className="inline-flex min-h-10 items-center gap-2 font-semibold text-ink hover:text-heading-em"
            >
              Back to top <ArrowUp aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
