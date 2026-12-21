import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { directory } from "@/content/site-map";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata = pageMetadata({
  title: "Site Map",
  description: `Every page on the ${site.name} website in Feasterville, PA: implant services, family, cosmetic and restorative dentistry, patient information and more.`,
  path: "/site-map",
});

const mainPages = [
  { label: "Home", href: "/" },
  { label: "Smile Gallery", href: "/smile-gallery" },
  { label: "All Services", href: "/our-services" },
  { label: "Contact & Appointments", href: "/contact" },
];

/** HTML site map: every page in the menu, grouped as in the menu (same data as the footer). */
export default function SiteMapPage() {
  const total = new Set(directory.flatMap((g) => g.items.map((l) => l.href))).size;

  return (
    <>
      <section className="border-b border-line py-section-sm">
        <div className="container-site">
          <Breadcrumbs label="Site Map" path="/site-map" />
          <Eyebrow>{site.name}</Eyebrow>
          <h1 className="mt-5 type-h1">Site map</h1>
          <p className="mt-6 type-lead max-w-[40rem]">
            All {total} pages on our website, grouped the same way as the main menu.
          </p>
          <ul className="mt-9 flex flex-wrap gap-2">
            {mainPages.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="chip-fx inline-flex min-h-11 items-center gap-1.5 rounded-btn border border-line-strong px-4 text-small font-semibold text-ink transition-colors duration-300 [--fx-fill:var(--color-primary)] hover:border-primary hover:text-on-primary"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div
          data-reveal-stagger
          className="container-site columns-3 gap-grid max-bp1024:columns-2 max-bp576:columns-1"
        >
          {directory.map((g) => (
            <div
              key={g.title}
              className="mb-grid break-inside-avoid rounded-card border border-line bg-surface p-[clamp(1.25rem,1rem+1vw,2rem)]"
            >
              <h2 className="flex items-baseline justify-between gap-4 type-h4">
                {g.href ? (
                  <Link href={g.href} className="hover:underline">
                    {g.title}
                  </Link>
                ) : (
                  g.title
                )}
                <span className="text-caption font-normal text-muted tabular-nums">
                  {g.items.length} {g.items.length === 1 ? "page" : "pages"}
                </span>
              </h2>
              <ul className="mt-4 border-t border-line pt-2">
                {g.items.map((l) => (
                  <li key={l.href} className="break-inside-avoid">
                    <Link
                      href={l.href}
                      className="group flex min-h-11 items-center justify-between gap-3 text-body text-copy transition-colors hover:text-ink"
                    >
                      {l.label}
                      <ArrowRight
                        aria-hidden
                        className="size-4 shrink-0 text-eyebrow opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
