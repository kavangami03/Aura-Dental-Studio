import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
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
 * The two dentists as compact profile cards. Portraits and biographies are not supplied yet,
 * so each card carries a small monogram tile rather than a stock face that could be mistaken
 * for the dentist. Swap the tile for a portrait when the practice sends photos.
 */
export function Dentists({ heading = "h2" }: { heading?: "h2" | "h3" }) {
  const H = heading;
  const C = heading === "h2" ? "h3" : "h4";
  return (
    <section className="section">
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-10">
        <div className="col-span-5 max-bp1200:col-span-12">
          <Eyebrow>Meet the dentists</Eyebrow>
          <H className="mt-5 type-h2">
            The people behind <em>your care</em>
          </H>
          <p className="mt-5 max-w-xl type-body">
            Get to know the dentists who look after you and your family, from routine checkups to
            implant care.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/meet-our-dentists">
              Meet our dentists <ArrowUpRight aria-hidden />
            </Button>
            <Button href="/contact" variant="outline">
              Request appointment <CalendarCheck aria-hidden />
            </Button>
          </div>
        </div>

        <ul
          data-reveal-stagger
          className="col-span-6 col-start-7 flex flex-col gap-grid max-bp1200:col-span-12 max-bp1200:col-start-1"
        >
          {site.dentists.map((d, i) => (
            <li key={d.name}>
              <Link
                href={`/meet-our-dentists/${d.slug}`}
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6 rounded-card border border-line bg-surface p-4 pr-6 transition-colors duration-300 hover:border-primary max-bp576:gap-4 max-bp481:grid-cols-[auto_minmax(0,1fr)] max-bp481:pr-4"
              >
                <span
                  aria-hidden
                  className="relative grid size-28 place-items-center overflow-hidden rounded-[calc(var(--radius-card)*0.75)] theme-brand max-bp576:size-20"
                >
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-3 text-line"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M8 100V46a42 42 0 0 1 84 0v54" />
                  </svg>
                  <span className="relative font-display text-[clamp(1.75rem,1.4rem+1vw,2.5rem)] tracking-wide text-heading-em italic">
                    {initials(d.name)}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block text-caption font-semibold tracking-[0.14em] text-eyebrow uppercase tabular-nums">
                    {String(i + 1).padStart(2, "0")} · Dentist
                  </span>
                  <C className="mt-2 type-h4">{d.name}</C>
                  <span className="mt-1 block type-small">{d.note}</span>
                </span>
                <span
                  aria-hidden
                  className="grid size-11 place-items-center rounded-btn border border-line-strong text-ink transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary max-bp481:hidden"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
