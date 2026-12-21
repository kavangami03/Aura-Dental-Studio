import { ArrowUpRight, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { site } from "@/config/site";
import { LazyMap } from "@/components/page/lazy-map";
import { getEntry, getPage } from "@/content/site-map";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { ContactForm } from "@/components/page/contact-form";
import { RelatedLinks } from "@/components/page/related-links";
import { Eyebrow } from "@/components/ui/eyebrow";

const page = getPage("contact")!;
const entry = getEntry("contact")!;

export const metadata = pageMetadata({
  title: page.metaTitle,
  description:
    "Contact Aura Family & Implant Dentistry at 137 West Street Road, Feasterville, PA 19053. Call (215) 357-1306 or send an appointment request online.",
  path: "/contact",
});

/**
 * Contact: a centred header with the three ways to reach us (call · email · visit) as one
 * strip, then the appointment request form beside the map. Everything is on screen at once.
 */
export default function ContactPage() {
  const l = site.location;
  const { phone = "", email = "" } = site.contact;
  const ways: {
    icon: LucideIcon;
    label: string;
    value: string;
    note: string;
    href: string;
    external?: boolean;
  }[] = [
    {
      icon: Phone,
      label: "Call us",
      value: phone,
      note: "The quickest way to book",
      href: site.phoneHref,
    },
    {
      icon: Mail,
      label: "Email us",
      value: email,
      note: "Questions, forms and records",
      href: `mailto:${email}`,
    },
    {
      icon: MapPin,
      label: "Visit us",
      value: l.street,
      note: `${l.city}, ${l.region} ${l.postalCode} · Directions`,
      href: l.mapsUrl,
      external: true,
    },
  ];

  return (
    <>
      <Breadcrumbs label={page.crumb} path="/contact" />

      <section className="border-b border-line section-sm">
        <div className="container-site">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Eyebrow center>Contact · Feasterville, PA</Eyebrow>
            <h1 className="mt-5 type-h1">
              Get in <em className="text-heading-em">touch</em>
            </h1>
            <p className="mt-5 type-lead">
              Call, email or send a request below. Our team will get back to you to find a time that
              suits you.
            </p>
          </div>

          <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-3 overflow-hidden rounded-card border border-line bg-surface shadow-card max-bp992:grid-cols-1">
            {ways.map((w, i) => (
              <li
                key={w.label}
                className={
                  i > 0 ? "border-l border-line max-bp992:border-t max-bp992:border-l-0" : ""
                }
              >
                <a
                  href={w.href}
                  {...(w.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="group relative flex h-full flex-col items-start gap-4 px-6 py-6 transition-colors duration-500 ease-out-expo hover:theme-brand max-bp992:flex-row max-bp992:items-center max-bp576:flex-col max-bp576:items-start max-bp576:gap-3 max-bp576:px-5 max-bp576:py-5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-soft text-eyebrow transition-colors duration-500 group-hover:bg-accent group-hover:text-on-accent max-bp576:size-10">
                    <w.icon aria-hidden className="size-5" />
                  </span>
                  <span className="w-full min-w-0 flex-1">
                    <span className="block type-eyebrow text-eyebrow">{w.label}</span>
                    <span
                      className={
                        w.label === "Email us"
                          ? "mt-1.5 block text-body font-semibold whitespace-nowrap text-ink"
                          : "mt-1 block font-display text-h5 leading-tight text-ink"
                      }
                    >
                      {w.value}
                    </span>
                    <span className="mt-1 block type-small text-muted">{w.note}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="absolute top-6 right-6 size-5 shrink-0 text-accent transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-bp992:static max-bp576:absolute max-bp576:top-5 max-bp576:right-5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-sm">
        <div className="container-site grid grid-cols-12 gap-grid">
          <div className="col-span-7 rounded-card border border-line bg-surface p-[clamp(1.5rem,1rem+2vw,3rem)] max-bp1200:col-span-12">
            <Eyebrow>Request an appointment</Eyebrow>
            <h2 className="mt-4 type-h2">
              Tell us what you <em>need</em>
            </h2>
            <p className="mt-3 max-w-xl type-body">
              Fill in a few details and we will call you to confirm a time. It only takes a minute.
            </p>
            <div className="mt-8">
              <ContactForm email={email} phone={phone} phoneHref={site.phoneHref} />
            </div>
          </div>

          <div className="col-span-5 flex flex-col overflow-hidden rounded-card border border-line bg-surface max-bp1200:col-span-12">
            {/* Map first, address bar below it, so nothing covers the map controls. */}
            <div className="relative min-h-[28rem] flex-1 bg-surface-2 max-bp1200:min-h-[24rem] max-bp576:min-h-[20rem]">
              <LazyMap
                title="Map showing Aura Family & Implant Dentistry at 137 West Street Road, Feasterville, PA"
                src="https://www.google.com/maps?q=137+West+Street+Road,+Feasterville,+PA+19053&output=embed"
                label="137 West Street Road, Feasterville, PA 19053"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line p-5">
              <address className="min-w-0 text-small text-copy not-italic">
                <span className="block font-semibold text-ink">{site.name}</span>
                {l.street}, {l.city}, {l.region} {l.postalCode}
              </address>
              <a
                href={l.mapsUrl}
                target="_blank"
                rel="noopener"
                aria-label="Get directions in Google Maps"
                className="grid size-11 shrink-0 place-items-center rounded-btn bg-primary text-on-primary transition-colors hover:bg-primary-hover"
              >
                <ArrowUpRight aria-hidden className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <RelatedLinks entry={entry} related={page.related} />
    </>
  );
}
