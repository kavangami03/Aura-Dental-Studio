import Link from "next/link";
import { BadgePercent, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";

/** Fixed call / offers / directions bar for phones (≤767px), like the prototype's "mobilecall" bar. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 hidden border-t border-line bg-canvas/95 backdrop-blur-md max-bp768:block">
      <div className="container-site grid grid-cols-[1fr_auto_auto] gap-2 py-2.5">
        {/* ≤374px: the phone-icon knob is hidden so the number stays on one line; the number itself
            reads as the call action. */}
        <Button
          href={site.phoneHref}
          className="w-full justify-between max-bp576:whitespace-nowrap max-bp375:[&_.btn-face]:flex-1 max-bp375:[&_.btn-knob]:hidden"
        >
          <Phone aria-hidden />
          <span className="sr-only">Call </span>
          {site.contact.phone}
        </Button>
        <Link
          href="/special-offers"
          aria-label="Special offers"
          className="inline-flex size-12 items-center justify-center rounded-btn bg-accent text-on-accent"
        >
          <BadgePercent aria-hidden className="size-5" />
        </Link>
        <a
          href={site.location.mapsUrl}
          target="_blank"
          rel="noopener"
          aria-label="Get directions"
          className="inline-flex size-12 items-center justify-center rounded-btn border border-line text-ink"
        >
          <MapPin aria-hidden className="size-5" />
        </a>
      </div>
    </div>
  );
}
