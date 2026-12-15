import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

/** Closing call to action on every page: heading, call / directions, and the visit details. */
export function CtaVisit({ title = "Let's talk about your smile" }: { title?: string }) {
  return (
    <section className="section-sm">
      <div className="container-site">
        <div className="relative grid grid-cols-12 gap-x-grid gap-y-10 overflow-hidden rounded-card px-[clamp(1.5rem,1rem+3vw,5rem)] py-[clamp(2.5rem,2rem+3vw,5.5rem)] theme-brand">
          <svg
            aria-hidden
            viewBox="0 0 400 520"
            className="pointer-events-none absolute -right-16 -bottom-24 h-[130%] text-line max-bp992:hidden"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M40 520V200a160 160 0 0 1 320 0v320" />
            <path d="M90 520V210a110 110 0 0 1 220 0v310" />
          </svg>

          <div className="relative col-span-7 max-bp992:col-span-12">
            <Eyebrow>Aura Dental Studio</Eyebrow>
            <h2 className="mt-5 max-w-[16ch] type-h2">{title}</h2>
            <p className="mt-6 type-lead">
              Call our team to discuss appointments and the right next step for your smile.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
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
                className="[--face-line:var(--color-line)]"
              >
                Get directions <ArrowUpRight aria-hidden />
              </Button>
            </div>
          </div>

          <address className="relative col-span-4 col-start-9 self-end not-italic max-bp992:col-span-12 max-bp992:col-start-1">
            <dl className="flex flex-col gap-6 border-l border-line pl-8 max-bp576:pl-5">
              <div>
                <dt className="type-eyebrow">Address</dt>
                <dd className="mt-2 flex items-start gap-2 text-body text-ink">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
                  <span>
                    {site.location.street}
                    <br />
                    {site.location.city}, {site.location.region} {site.location.postalCode}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="type-eyebrow">Phone</dt>
                <dd className="mt-2 text-body text-ink">
                  <a href={site.phoneHref} className="hover:underline">
                    {site.contact.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="type-eyebrow">Appointments</dt>
                <dd className="mt-2 text-body text-copy">
                  Call to book. Our team will confirm availability.
                </dd>
              </div>
            </dl>
          </address>
        </div>
      </div>
    </section>
  );
}
