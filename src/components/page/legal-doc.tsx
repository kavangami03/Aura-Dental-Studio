import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone } from "lucide-react";
import { legalPages } from "@/content/legal";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { Eyebrow } from "@/components/ui/eyebrow";

export const getLegal = (slug: string) => legalPages.find((p) => p.slug === slug);

export function legalMetadata(slug: string) {
  const page = getLegal(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.metaDescription, path: `/${slug}` });
}

/**
 * Privacy, Accessibility and Terms pages: a centred header, then the sections as a numbered
 * hairline list with a slim "On this page" index beside them (hidden ≤1023px, where the list
 * reads straight down). Plain, readable measure; links to the other legal pages at the end.
 */
export function LegalDoc({ slug }: { slug: string }) {
  const page = getLegal(slug);
  if (!page) notFound();
  const others = legalPages.filter((p) => p.slug !== slug);

  return (
    <section className="section-sm">
      <div className="container-site">
        <header className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Eyebrow center>Legal · Updated {page.updated}</Eyebrow>
          <h1 className="mt-5 type-h1">{page.title}</h1>
          <p className="mt-5 type-lead max-w-3xl">{page.intro}</p>
        </header>

        <div className="mt-12 grid grid-cols-12 gap-x-grid gap-y-8 max-bp768:mt-8">
          <nav aria-label="On this page" className="col-span-3 max-bp1024:hidden">
            <div className="sticky top-[calc(var(--spacing-header)+2rem)] border-t-2 border-accent pt-4">
              <p className="type-eyebrow text-eyebrow">On this page</p>
              <ol className="mt-3 space-y-1">
                {page.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a
                      href={`#section-${i + 1}`}
                      className="flex gap-3 py-1 type-small text-copy transition-colors hover:text-heading-em"
                    >
                      <span className="w-5 shrink-0 font-display text-eyebrow italic tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="col-span-8 col-start-5 max-bp1024:col-span-12 max-bp1024:col-start-1">
            <ol>
              {page.sections.map((s, i) => (
                <li
                  key={s.heading}
                  id={`section-${i + 1}`}
                  className="grid scroll-mt-header grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b border-line py-7 first:border-t max-bp576:grid-cols-[2.25rem_minmax(0,1fr)]"
                >
                  <span
                    aria-hidden
                    className="font-display text-h4 leading-none text-eyebrow italic tabular-nums"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="type-h4">{s.heading}</h2>
                    {s.body.map((para) => (
                      <p key={para.slice(0, 48)} className="mt-3 max-w-[70ch] type-body">
                        {para}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              <p className="flex flex-wrap gap-x-6 gap-y-2 type-small">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/${o.slug}`}
                    className="inline-flex min-h-11 items-center link"
                  >
                    {o.title}
                  </Link>
                ))}
              </p>
              <a
                href={site.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink hover:text-heading-em"
              >
                <Phone aria-hidden className="size-4 text-accent" />
                {site.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
