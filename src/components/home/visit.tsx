import type { ReactNode } from "react";
import { ArrowUpRight, CalendarCheck, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * Closing section on every page: one compact navy card, visit details on the left (2 × 2
 * grid) and the lazy-loaded map filling the right half (below the fold).
 */
export function Visit({
  title = (
    <>
      Questions about <em>your smile?</em>
    </>
  ),
  tight = false,
}: {
  /** Section heading; inner pages pass their own call-to-action title. */
  title?: ReactNode;
  /** Smaller vertical padding, used at the foot of inner pages. */
  tight?: boolean;
}) {
  const rows = [
    {
      icon: MapPin,
      k: "Address",
      v: (
        <>
          {site.location.street}
          <br />
          {site.location.city}, {site.location.region} {site.location.postalCode}
        </>
      ),
    },
    {
      icon: Phone,
      k: "Phone",
      v: (
        <a href={site.phoneHref} className="underline-offset-4 hover:underline">
          {site.contact.phone}
        </a>
      ),
    },
    {
      icon: Mail,
      k: "Email",
      v: (
        <a
          href={`mailto:${site.contact.email}`}
          className="[overflow-wrap:anywhere] underline-offset-4 hover:underline"
        >
          {site.contact.email}
        </a>
      ),
    },
    {
      icon: CalendarCheck,
      k: "Appointments",
      v: "Call to book. We confirm availability with you.",
    },
  ];

  return (
    <section className={tight ? "section-sm" : "section"}>
      <div className="container-site">
        <div className="grid grid-cols-12 overflow-hidden rounded-card theme-brand">
          <div className="col-span-6 p-[clamp(1.5rem,1rem+2vw,3.5rem)] max-bp1200:col-span-12">
            <Eyebrow>Visit us in Feasterville</Eyebrow>
            <h2 className="mt-4 type-h3">{title}</h2>
            <p className="mt-3 type-body">
              Call our team to discuss appointments and the right next step for you.
            </p>
            <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-7 max-bp576:grid-cols-1">
              {rows.map(({ icon: Icon, k, v }) => (
                <div key={k} className="flex min-w-0 gap-3">
                  <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-eyebrow" />
                  <div className="min-w-0">
                    <dt className="type-eyebrow">{k}</dt>
                    <dd className="mt-1 text-small text-ink">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.phoneHref}>
                Call {site.contact.phone} <Phone aria-hidden />
              </Button>
              <Button href={site.location.mapsUrl} target="_blank" rel="noopener" variant="outline">
                Get directions <ArrowUpRight aria-hidden />
              </Button>
            </div>
          </div>

          <div className="relative col-span-6 min-h-[24rem] bg-surface-2 max-bp1200:col-span-12 max-bp576:min-h-[18rem]">
            <iframe
              title="Map showing Aura Family & Implant Dentistry at 137 West Street Road, Feasterville, PA"
              src="https://www.google.com/maps?q=137+West+Street+Road,+Feasterville,+PA+19053&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
