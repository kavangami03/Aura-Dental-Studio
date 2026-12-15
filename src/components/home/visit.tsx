import { ArrowUpRight, CalendarCheck, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArchLines } from "@/components/graphics/seal";

/** Closing section: visit details on a navy card beside a lazy-loaded map (below the fold). */
export function Visit() {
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
      icon: CalendarCheck,
      k: "Appointments",
      v: "Call to book. Our team will confirm availability with you.",
    },
  ];

  return (
    <section className="deco deco-letter-r section">
      <div className="container-site grid grid-cols-12 gap-grid">
        <div className="relative col-span-5 overflow-hidden rounded-card p-[clamp(1.75rem,1rem+3vw,4rem)] theme-brand max-bp1024:col-span-12">
          <ArchLines
            className="pointer-events-none absolute -right-28 -bottom-16 h-[55%] text-line opacity-60"
            count={3}
          />
          <div className="relative">
            <Eyebrow>Visit Aura Dental Studio</Eyebrow>
            <h2 className="mt-5 type-h2">
              Questions about <em>your smile?</em>
            </h2>
            <p className="mt-5 type-body">
              Call our team to discuss appointments and the right next step for you.
            </p>
            <dl className="mt-9 flex flex-col gap-6 border-t border-line pt-8">
              {rows.map(({ icon: Icon, k, v }) => (
                <div key={k} className="flex gap-4">
                  <Icon aria-hidden className="mt-1 size-5 shrink-0 text-eyebrow" />
                  <div>
                    <dt className="type-eyebrow">{k}</dt>
                    <dd className="mt-1.5 text-body text-ink">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={site.phoneHref} size="lg">
                <Phone aria-hidden />
                Call {site.contact.phone}
              </Button>
              <Button
                href={site.location.mapsUrl}
                target="_blank"
                rel="noopener"
                variant="outline"
                size="lg"
              >
                Get directions <ArrowUpRight aria-hidden />
              </Button>
            </div>
          </div>
        </div>

        <div className="relative col-span-7 min-h-[28rem] overflow-hidden rounded-card border border-line bg-surface-2 max-bp1024:col-span-12 max-bp576:min-h-[20rem]">
          <iframe
            title="Map showing Aura Dental Studio at 137 West Street Road, Feasterville, PA"
            src="https://www.google.com/maps?q=137+West+Street+Road,+Feasterville,+PA+19053&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
