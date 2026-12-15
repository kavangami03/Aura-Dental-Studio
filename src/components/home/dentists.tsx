import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { Eyebrow } from "@/components/ui/eyebrow";

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .replace(/,.*$/, "")
    .split(" ")
    .map((w) => w[0])
    .join("");

/**
 * The two dentists. Portraits and biographies are not supplied yet, so each card uses a
 * monogram in the arch shape rather than a stock face that could be mistaken for the dentist.
 */
export function Dentists({ heading = "h2" }: { heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <section className="deco deco-arch-br section">
      <div className="container-site grid grid-cols-12 gap-x-grid gap-y-12">
        <div className="col-span-4 max-bp1024:col-span-12">
          <Eyebrow>Meet the dentists</Eyebrow>
          <H className="mt-5 type-h2">
            The people behind <em>your care</em>
          </H>
          <p className="mt-6 type-body">
            Get to know the people behind your care: a conversation first, then clear options.
          </p>
          <Link
            href="/meet-our-dentists"
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline-offset-4 hover:underline"
          >
            Meet our dentists <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <ul
          data-reveal-stagger
          className="col-span-7 col-start-6 grid grid-cols-2 gap-grid max-bp1024:col-span-12 max-bp1024:col-start-1 max-bp576:grid-cols-1"
        >
          {site.dentists.map((d) => (
            <li key={d.name} className="flex flex-col">
              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[var(--radius-arch)] theme-brand">
                <svg
                  aria-hidden
                  viewBox="0 0 200 250"
                  className="absolute inset-x-8 top-8 text-line"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M10 250V100a90 90 0 0 1 180 0v150" />
                </svg>
                <span
                  aria-hidden
                  className="relative font-display text-[clamp(3.5rem,2.5rem+3vw,6rem)] font-normal tracking-wide text-heading-em italic"
                >
                  {initials(d.name)}
                </span>
              </div>
              <h3 className="mt-6 type-h4">{d.name}</h3>
              <p className="mt-2 type-small">{d.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
