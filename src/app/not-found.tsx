import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { NotFoundStage } from "@/components/page/not-found-stage";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const links = [
  { href: "/dental-implants", label: "Dental implants", note: "Single teeth to full arches" },
  { href: "/family-dentistry", label: "Family dentistry", note: "Checkups, cleanings, fillings" },
  { href: "/emergency-dentist", label: "Emergency dentist", note: "Toothache, chips, swelling" },
  { href: "/site-map", label: "Site map", note: "Every page in one list" },
];

/**
 * 404: the zero of "404" is an empty tooth socket and the missing tooth floats above it (see
 * NotFoundStage). The H1 and copy are static so they paint at once; only the stage animates.
 */
export default function NotFound() {
  return (
    <section className="overflow-clip section-sm">
      <div className="container-site flex flex-col items-center text-center">
        <NotFoundStage />

        <Eyebrow center className="mt-8 max-bp576:mt-6">
          Error 404 · Page not found
        </Eyebrow>
        <h1 className="mt-4 max-w-4xl type-h1">
          This page left a gap in the <em className="text-heading-em">smile</em>
        </h1>
        <p className="mt-5 type-lead max-w-2xl">
          The link may be out of date, or the page has moved. Let&apos;s get you back to the right
          chair.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 max-bp481:w-full max-bp481:flex-col">
          <Button href="/">Back to home</Button>
          <Button href={site.phoneHref} variant="outline">
            Call {site.contact.phone}
            <Phone aria-hidden />
          </Button>
        </div>

        <nav aria-label="Popular pages" className="mt-14 w-full max-w-6xl max-bp768:mt-10">
          <ol className="nf-links grid grid-cols-4 border-t border-line text-left max-bp992:grid-cols-2 max-bp576:grid-cols-1">
            {links.map((l, i) => (
              <li
                key={l.href}
                className="border-b border-line max-bp992:odd:border-r max-bp576:odd:border-r-0 [&:not(:last-child)]:border-r max-bp992:[&:not(:last-child)]:border-r-0"
              >
                <Link
                  href={l.href}
                  className="group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-4 p-5 transition-colors hover:bg-surface max-bp576:px-1"
                >
                  <span className="font-display text-h4 leading-none text-eyebrow italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{l.label}</span>
                    <span className="mt-1 block type-small text-muted">{l.note}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 text-accent transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
