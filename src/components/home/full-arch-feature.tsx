import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseById } from "@/content/cases";
import { getPage } from "@/content/site-map";
import { CaseFigure } from "@/components/cases/case-figure";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

const links = [
  ["/all-on-x-dental-implants", "All-on-X dental implants"],
  ["/full-mouth-dental-implants", "Full-mouth dental implants"],
  ["/implant-supported-dentures", "Implant-supported dentures"],
  ["/dental-implant-consultation", "Implant consultation"],
] as const;

/** Navy feature for the practice's signature work: a real full-arch case + the All-on-X basics. */
export function FullArchFeature() {
  const page = getPage("all-on-x-dental-implants");
  const basics = page?.topics.slice(0, 2) ?? [];
  return (
    <section className="deco deco-gold deco-arch-bl section theme-brand">
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-14">
        <div className="col-span-5 max-bp1024:col-span-12 max-bp1024:mx-auto max-bp1024:w-full max-bp1024:max-w-lg">
          <CaseFigure
            item={caseById("full-arch-4")}
            sizes="(max-width: 1023px) 92vw, 36vw"
            frameClassName="rounded-[var(--radius-arch)]"
          />
        </div>

        <div className="col-span-6 col-start-7 max-bp1024:col-span-12 max-bp1024:col-start-1">
          <Eyebrow>Full-arch &amp; implant care</Eyebrow>
          <h2 className="mt-5 type-h2">
            When most teeth need replacing, <em>start with a plan</em>
          </h2>
          <div className="mt-10 flex flex-col gap-8">
            {basics.map((t, i) => (
              <div key={t.title} className="grid grid-cols-[3rem_1fr] gap-x-4">
                <span
                  aria-hidden
                  className="font-display text-h4 font-normal text-eyebrow italic tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-h4">{t.title}</h3>
                  <p className="mt-2 type-body">{t.body[0]}</p>
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-10 grid grid-cols-2 border-t border-line max-bp576:grid-cols-1">
            {links.map(([href, label]) => (
              <li key={href} className="border-b border-line">
                <Link
                  href={href}
                  className="group flex min-h-13 items-center justify-between gap-3 pr-4 text-body text-ink"
                >
                  {label}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/all-on-x-dental-implants" className="mt-10" size="lg">
            Learn about All-on-X
          </Button>
        </div>
      </div>
    </section>
  );
}
