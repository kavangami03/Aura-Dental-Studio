import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { getEntry, getPage } from "@/content/site-map";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/page/page-hero";
import { RelatedLinks } from "@/components/page/related-links";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

const page = getPage("contact")!;
const entry = getEntry("contact")!;

export const metadata = pageMetadata({
  title: page.metaTitle,
  description:
    "Contact Aura Family & Implant Dentistry at 137 West Street Road, Feasterville, PA 19053, or call (215) 357-1306 to ask about dental appointments.",
  path: "/contact",
});

export default function ContactPage() {
  const l = site.location;
  return (
    <>
      <PageHero entry={entry} page={page} jumps={[{ href: "#visit", label: "Address & map" }]} />
      <section id="visit" className="scroll-mt-header border-t border-line section">
        <div className="container-site grid grid-cols-12 gap-x-grid gap-y-12">
          <div className="col-span-5 max-bp1024:col-span-12">
            <Eyebrow>Contact our office</Eyebrow>
            <h2 className="mt-5 type-h2">
              Visit us in <em>Feasterville</em>
            </h2>
            <address className="mt-10 flex flex-col not-italic">
              <div className="flex items-start gap-5 border-t border-line py-7">
                <MapPin aria-hidden className="mt-1 size-6 shrink-0 text-eyebrow" />
                <div>
                  <p className="type-eyebrow">Address</p>
                  <p className="mt-2 type-h4">
                    {l.street}
                    <br />
                    {l.city}, {l.region} {l.postalCode}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 border-t border-line py-7">
                <Phone aria-hidden className="mt-1 size-6 shrink-0 text-eyebrow" />
                <div>
                  <p className="type-eyebrow">Phone</p>
                  <a href={site.phoneHref} className="mt-2 block type-h4 hover:underline">
                    {site.contact.phone}
                  </a>
                  <p className="mt-2 type-small">
                    Call our team to book. We will confirm appointment availability.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 border-y border-line py-7">
                <Mail aria-hidden className="mt-1 size-6 shrink-0 text-eyebrow" />
                <div className="min-w-0">
                  <p className="type-eyebrow">Email</p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="mt-2 block type-h4 [overflow-wrap:anywhere] hover:underline max-bp375:text-body"
                  >
                    {site.contact.email}
                  </a>
                </div>
              </div>
            </address>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.phoneHref} size="lg">
                <Phone aria-hidden />
                Call now
              </Button>
              <Button href={l.mapsUrl} target="_blank" rel="noopener" variant="outline" size="lg">
                Get directions <ArrowUpRight aria-hidden />
              </Button>
            </div>
          </div>
          <div className="col-span-6 col-start-7 max-bp1024:col-span-12 max-bp1024:col-start-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-arch)] border border-line bg-surface-2 max-bp1024:aspect-[4/3] max-bp1024:rounded-card">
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
      <RelatedLinks entry={entry} related={page.related} />
    </>
  );
}
