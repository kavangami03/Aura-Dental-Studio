import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";

/** Navy utility bar above the header. Desktop only: phones get the sticky call bar instead. */
export function TopBar() {
  return (
    <div className="theme-brand max-bp1200:hidden">
      <div className="container-site flex min-h-10 items-center justify-between gap-6 text-caption">
        <a
          href={site.location.mapsUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-10 items-center gap-2 text-copy hover:text-ink"
        >
          <MapPin aria-hidden className="size-3.5 text-eyebrow" />
          {site.contact.address}
        </a>
        <p className="flex items-center gap-6 text-copy">
          <span>Implant, cosmetic &amp; family dentistry</span>
          <a
            href={`mailto:${site.contact.email}`}
            className="inline-flex min-h-10 items-center gap-2 text-ink hover:underline"
          >
            <Mail aria-hidden className="size-3.5 text-eyebrow" />
            {site.contact.email}
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-10 items-center gap-2 font-semibold text-ink hover:underline"
          >
            <Phone aria-hidden className="size-3.5 text-eyebrow" />
            {site.contact.phone}
          </a>
        </p>
      </div>
    </div>
  );
}
