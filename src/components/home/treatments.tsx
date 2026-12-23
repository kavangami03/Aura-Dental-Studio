import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import implantConsult from "@/assets/images/stock/implant-consult-scan.jpg";
import familyChild from "@/assets/images/stock/family-child-checkup.jpg";
import rootCanal from "@/assets/images/stock/root-canal-dentist.jpg";
import mirrorSmile from "@/assets/images/stock/patient-info-mirror.jpg";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

type Service = {
  href: string;
  title: string;
  text: string;
  img: StaticImageData;
  alt: string;
  position?: string;
  links: [href: string, label: string][];
};

/** The reference site's four service pillars: implants, family, restorative, cosmetic. */
const services: Service[] = [
  {
    href: "/dental-implants",
    title: "Dental Implants",
    text: "Replace one tooth, several teeth or a full arch, planned after a thorough evaluation.",
    img: implantConsult,
    alt: "Dentist reviewing a dental scan on a tablet with a patient in the chair",
    position: "40% 55%",
    links: [
      ["/single-tooth-dental-implants", "Single-tooth implants"],
      ["/all-on-x-dental-implants", "All-on-X"],
      ["/implant-supported-dentures", "Implant-supported dentures"],
    ],
  },
  {
    href: "/family-dentistry",
    title: "Family Dentistry",
    text: "Everyday care for every age, from checkups and cleanings to urgent visits.",
    img: familyChild,
    alt: "Young girl giving a thumbs up beside her dentist after a checkup",
    position: "60% 35%",
    links: [
      ["/dental-cleanings", "Exams & cleanings"],
      ["/emergency-dentist", "Emergency dentistry"],
      ["/tmj-treatment", "TMJ/TMD treatment"],
    ],
  },
  {
    href: "/dental-crowns",
    title: "Restorative",
    text: "Repair and strengthen damaged teeth, with every alternative explained first.",
    img: rootCanal,
    alt: "Dentist wearing magnifying loupes treating a patient",
    position: "45% 35%",
    links: [
      ["/dental-crowns", "Dental crowns"],
      ["/root-canal-treatment", "Root canal therapy"],
      ["/dentures", "Dentures"],
    ],
  },
  {
    href: "/cosmetic-dentistry",
    title: "Cosmetic",
    text: "Brighter, straighter, more even smiles that still look and feel like you.",
    img: mirrorSmile,
    alt: "Patient smiling into a hand mirror while her dentist checks the result",
    position: "55% 40%",
    links: [
      ["/porcelain-veneers", "Porcelain veneers"],
      ["/teeth-whitening", "Teeth whitening"],
      ["/invisalign", "Invisalign"],
    ],
  },
];

/**
 * What we do: the reference site's four service cards (photo, title, one line, "See more"),
 * each with three direct links to its most-asked treatments, then a link to every service.
 */
export function Treatments() {
  return (
    <section id="services" className="deco deco-marks scroll-mt-header bg-surface section">
      <div className="container-site">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>What we do</Eyebrow>
          <h2 className="mt-5 type-h2">
            Our dental <em>services</em>
          </h2>
          <p className="mt-5 max-w-2xl type-body">
            From a first checkup to a complete new smile, every treatment begins the same way: an
            examination, a clear explanation and an estimate before anything starts.
          </p>
          <Button href="/our-services" variant="outline" className="mt-7">
            See all services <ArrowUpRight aria-hidden />
          </Button>
        </div>

        <ul
          data-reveal-stagger
          className="mt-10 grid grid-cols-4 gap-grid max-bp1200:grid-cols-2 max-bp576:grid-cols-1"
        >
          {services.map((s, i) => (
            <li
              key={s.href}
              className="group flex flex-col overflow-hidden rounded-card border border-line bg-canvas transition-colors hover:border-line-strong"
            >
              <Link
                href={s.href}
                className="relative block aspect-[4/3] overflow-hidden bg-surface-2"
              >
                <Image
                  src={s.img}
                  alt={s.alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 575px) 92vw, (max-width: 1199px) 46vw, 23vw"
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  style={{ objectPosition: s.position }}
                />
                <span className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-full bg-canvas/95 font-display text-body text-heading-em italic tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-[clamp(1.25rem,1rem+0.75vw,1.75rem)]">
                <h3 className="type-h4">
                  <Link href={s.href} className="hover:text-heading-em">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-2 type-small max-bp768:text-body">{s.text}</p>
                <ul className="mt-5 border-t border-line">
                  {s.links.map(([href, label]) => (
                    <li key={href} className="border-b border-line">
                      <Link
                        href={href}
                        className="flex min-h-11 items-center justify-between gap-3 text-small text-copy transition-colors hover:text-ink"
                      >
                        {label}
                        <ArrowRight aria-hidden className="size-3.5 shrink-0 text-eyebrow" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={s.href}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-small font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current"
                >
                  See more <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
