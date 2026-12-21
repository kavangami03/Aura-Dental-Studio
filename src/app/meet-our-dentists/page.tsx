import { getEntry, getPage } from "@/content/site-map";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/config/site";
import { Dentists } from "@/components/home/dentists";
import { FirstVisit } from "@/components/home/first-visit";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CtaVisit } from "@/components/page/cta-visit";
import { HeadingWithPlace } from "@/components/page/page-hero";
import { RelatedLinks } from "@/components/page/related-links";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Phone } from "lucide-react";

const page = getPage("meet-our-dentists")!;
const entry = getEntry("meet-our-dentists")!;

export const metadata = pageMetadata({
  title: page.metaTitle,
  description:
    "Meet Dr. Aarti Lala and Dr. Krunal Patel, DDS, the dentists at Aura Family & Implant Dentistry in Feasterville, PA.",
  path: "/meet-our-dentists",
});

/** Typographic hero (no stock faces on the dentists page), then the dentist cards. */
export default function MeetOurDentistsPage() {
  return (
    <>
      <section className="relative overflow-x-clip pt-section-sm pb-section-sm">
        <div className="container-site">
          <Breadcrumbs label={page.crumb} path="/meet-our-dentists" />
          <div className="grid grid-cols-12 items-end gap-x-grid gap-y-8">
            <div className="col-span-8 max-bp1024:col-span-12">
              <Eyebrow>Aura Family & Implant Dentistry · Feasterville, PA</Eyebrow>
              <h1 className="mt-5 max-w-[16ch] type-display">
                <HeadingWithPlace text={page.h1} />
              </h1>
            </div>
            <div className="col-span-4 max-bp1024:col-span-12">
              <p className="type-lead">{page.lead}</p>
              <Button href={site.phoneHref} size="lg" className="mt-8">
                <Phone aria-hidden />
                Call {site.contact.phone}
              </Button>
            </div>
          </div>
        </div>
      </section>
      <div className="border-t border-line" />
      <Dentists />
      <FirstVisit />
      <RelatedLinks entry={entry} related={page.related} />
      <CtaVisit title={page.ctaTitle} />
    </>
  );
}
