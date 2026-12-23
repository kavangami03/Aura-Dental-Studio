import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CalendarCheck, Phone } from "lucide-react";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CtaVisit } from "@/components/page/cta-visit";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * One profile page per dentist (/meet-our-dentists/<slug>). It shows only facts the practice has
 * confirmed (site.dentists): name, credentials, education when known. A portrait and a written
 * biography replace the monogram and the fact list once the practice sends them.
 */
/** Unknown dentist slugs must answer with a real 404 status (not a streamed 200), so this route
 * renders before streaming, like the [slug] pages. */
export const instant = false;

export function generateStaticParams() {
  return site.dentists.map((d) => ({ dentist: d.slug }));
}

const find = (slug: string) => site.dentists.find((d) => d.slug === slug);
const shortName = (name: string) => name.replace(/,.*$/, "");
const initials = (name: string) =>
  shortName(name)
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((w) => w[0])
    .join("");

export async function generateMetadata({
  params,
}: PageProps<"/meet-our-dentists/[dentist]">): Promise<Metadata> {
  const d = find((await params).dentist);
  if (!d) return { title: "Page not found", robots: { index: false } };
  return pageMetadata({
    title: `${shortName(d.name)}, ${d.credentials} | Dentist in Feasterville, PA`,
    description: `Meet ${shortName(d.name)}, ${d.credentials}, a dentist at ${site.name} in Feasterville, PA. Call ${site.contact.phone} to book a visit.`,
    path: `/meet-our-dentists/${d.slug}`,
  });
}

const care = [
  {
    href: "/dental-implants",
    title: "Implant services",
    note: "Single implants, full arch and implant dentures",
  },
  {
    href: "/family-dentistry",
    title: "Family dentistry",
    note: "Checkups, cleanings and care for every age",
  },
  {
    href: "/cosmetic-dentistry",
    title: "Cosmetic dentistry",
    note: "Whitening, veneers and smile makeovers",
  },
];

export default async function DentistPage({ params }: PageProps<"/meet-our-dentists/[dentist]">) {
  const d = find((await params).dentist);
  if (!d) notFound();
  const name = shortName(d.name);
  const others = site.dentists.filter((o) => o.slug !== d.slug);

  const facts: [string, React.ReactNode][] = [
    ["Role", `Dentist at ${site.name}`],
    ["Credentials", `${d.credentials} (Doctor of Dental Surgery)`],
    ...(d.education ? ([["Education", d.education]] as [string, string][]) : []),
    [
      "Office",
      `${site.location.street}, ${site.location.city}, ${site.location.region} ${site.location.postalCode}`,
    ],
    [
      "Appointments",
      <a key="tel" href={site.phoneHref} className="font-semibold link tabular-nums">
        {site.contact.phone}
      </a>,
    ],
  ];

  return (
    <>
      <Breadcrumbs label={name} path={`/meet-our-dentists/${d.slug}`} />

      {/* Profile: monogram tile beside the name and the confirmed facts. */}
      <section className="section-sm">
        <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-10">
          <div className="col-span-4 max-bp1024:col-span-12 max-bp1024:mx-auto max-bp1024:w-full max-bp1024:max-w-md">
            <div
              aria-hidden
              className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-card theme-brand max-bp1024:aspect-[4/3]"
            >
              <svg
                viewBox="0 0 100 125"
                preserveAspectRatio="none"
                className="absolute inset-[8%] h-[84%] w-[84%] text-line"
                fill="none"
                stroke="currentColor"
                vectorEffect="non-scaling-stroke"
              >
                <path d="M4 125V50a46 46 0 0 1 92 0v75" vectorEffect="non-scaling-stroke" />
                <path d="M16 125V52a34 34 0 0 1 68 0v73" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="relative font-display text-[clamp(4.5rem,3rem+5vw,9rem)] leading-none tracking-wide text-heading-em italic">
                {initials(d.name)}
              </span>
            </div>
          </div>

          <div className="col-span-8 max-bp1024:col-span-12">
            <Eyebrow>Dentist · Feasterville, PA</Eyebrow>
            <h1 className="mt-5 type-h1">
              {name}, <em className="text-heading-em">{d.credentials}</em>
            </h1>
            <p className="mt-5 type-lead max-w-2xl">
              {name} is a dentist at {site.name} on West Street Road in Feasterville
              {others.length > 0 &&
                `, working alongside ${others.map((o) => shortName(o.name)).join(" and ")}`}
              .
            </p>

            <dl className="mt-8 border-t border-line">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[10rem_minmax(0,1fr)] gap-4 border-b border-line py-3.5 max-bp576:grid-cols-1 max-bp576:gap-1"
                >
                  <dt className="type-eyebrow text-eyebrow">{label}</dt>
                  <dd className="type-body text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact">
                Request appointment <CalendarCheck aria-hidden />
              </Button>
              <Button href={site.phoneHref} variant="outline">
                Call {site.contact.phone} <Phone aria-hidden />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Care offered at the practice, then the other dentists. */}
      <section className="border-t border-line section-sm">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow center>At Aura</Eyebrow>
            <h2 className="mt-5 type-h2">
              Care you can book <em className="text-heading-em">here</em>
            </h2>
          </div>
          <ul className="mt-10 grid grid-cols-3 border-y border-line max-bp992:grid-cols-1">
            {care.map((c, i) => (
              <li
                key={c.href}
                className={
                  i > 0 ? "border-l border-line max-bp992:border-t max-bp992:border-l-0" : ""
                }
              >
                <Link
                  href={c.href}
                  className="group flex h-full items-center justify-between gap-4 px-6 py-6 transition-colors duration-300 hover:bg-surface"
                >
                  <span>
                    <span className="block font-display text-h4 leading-tight text-ink">
                      {c.title}
                    </span>
                    <span className="mt-1 block type-small text-muted">{c.note}</span>
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="size-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {others.map((o) => (
              <Button key={o.slug} href={`/meet-our-dentists/${o.slug}`} variant="outline">
                Meet {shortName(o.name)} <ArrowUpRight aria-hidden />
              </Button>
            ))}
            <Button href="/meet-our-dentists" variant="outline">
              All our dentists <ArrowUpRight aria-hidden />
            </Button>
          </div>
        </div>
      </section>

      <CtaVisit title={`Ready to meet ${name}?`} />
    </>
  );
}
