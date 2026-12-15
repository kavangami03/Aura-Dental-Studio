import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import servicesTeam from "@/assets/images/stock/services-team-treatment.jpg";
import financingChair from "@/assets/images/stock/financing-patient-chair.jpg";
import blogCheckup from "@/assets/images/stock/blog-checkup.jpg";
import { Eyebrow } from "@/components/ui/eyebrow";

const items: {
  href: string;
  tag: string;
  title: string;
  text: string;
  img: StaticImageData;
  alt: string;
  position: string;
}[] = [
  {
    href: "/patient-information",
    tag: "New patients",
    title: "Getting ready for your appointment",
    text: "What to bring, how records and insurance questions are handled, and what happens at your consultation.",
    img: servicesTeam,
    alt: "Dentist and assistant treating a patient together",
    position: "50% 35%",
  },
  {
    href: "/financing",
    tag: "Insurance & financing",
    title: "Understanding costs before treatment",
    text: "The questions to ask about your dental benefits, payment options and your personalized estimate.",
    img: financingChair,
    alt: "Smiling patient sitting in a dental chair",
    position: "35% 40%",
  },
  {
    href: "/blog",
    tag: "Dental blog",
    title: "Patient education, in plain language",
    text: "Dentist-reviewed articles on oral health, treatment options and caring for your smile at home.",
    img: blogCheckup,
    alt: "Patient relaxing during a dental checkup",
    position: "50% 50%",
  },
];

export function Resources() {
  return (
    <section className="deco deco-smile-bl bg-surface section">
      <div className="container-site">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow center>Patient resources</Eyebrow>
          <h2 className="mt-5 type-h2">
            Everything to know <em>before you visit</em>
          </h2>
          <Link
            href="/about"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline-offset-4 hover:underline"
          >
            About Aura Dental Studio <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>

        <ul data-reveal-stagger className="mt-14 grid grid-cols-3 gap-grid max-bp992:grid-cols-1">
          {items.map((it) => (
            <li key={it.href}>
              <Link
                href={it.href}
                className="group grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-card border border-line bg-canvas transition-colors hover:border-line-strong max-bp992:grid-cols-[2fr_3fr] max-bp992:grid-rows-1 max-bp576:grid-cols-1"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-surface-2 max-bp992:aspect-auto max-bp992:min-h-48 max-bp576:aspect-[16/10]">
                  <Image
                    src={it.img}
                    alt={it.alt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 575px) 92vw, (max-width: 991px) 38vw, 30vw"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                    style={{ objectPosition: it.position }}
                  />
                </span>
                <span className="flex flex-col p-[clamp(1.25rem,1rem+1vw,2rem)]">
                  <span className="type-eyebrow">{it.tag}</span>
                  <span className="mt-3 font-display text-h4 leading-tight text-ink">
                    {it.title}
                  </span>
                  <span className="mt-3 type-small">{it.text}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-small font-semibold text-ink group-hover:underline">
                    Read more <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
