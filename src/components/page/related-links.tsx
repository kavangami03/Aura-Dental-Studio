import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blurb, entries, getEntry, type PageEntry } from "@/content/site-map";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * Related services: the page's own related links first, topped up with pages from the
 * same group so every page links to four neighbours.
 */
export function RelatedLinks({
  entry,
  related,
}: {
  entry: PageEntry;
  related: { href: string; label: string }[];
}) {
  const picked: PageEntry[] = [];
  for (const r of related) {
    const e = getEntry(r.href.replace(/^\//, ""));
    if (e && e.slug !== entry.slug && !picked.includes(e)) picked.push(e);
  }
  for (const e of entries) {
    if (picked.length >= 4) break;
    if (e.group === entry.group && e.slug !== entry.slug && !picked.includes(e)) picked.push(e);
  }
  const items = picked.slice(0, 4);

  return (
    <section className="deco deco-marks bg-surface section-sm">
      <div className="container-site">
        <div className="flex flex-col items-center text-center">
          <Eyebrow center>Continue exploring</Eyebrow>
          <h2 className="mt-5 type-h3">Related services &amp; resources</h2>
        </div>
        <ul
          data-reveal-stagger
          className="mt-10 grid grid-cols-4 border-t border-line max-bp1200:grid-cols-2 max-bp576:grid-cols-1"
        >
          {items.map((e) => (
            <li key={e.slug} className="border-b border-line">
              <Link
                href={`/${e.slug}`}
                className="group flex h-full flex-col gap-3 py-7 pr-6 transition-colors"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="type-h4 group-hover:text-heading-em">{e.label}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  />
                </span>
                <span className="type-small">{blurb(e.slug)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
