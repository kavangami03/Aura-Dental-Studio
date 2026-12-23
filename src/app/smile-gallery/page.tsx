import { cases } from "@/content/cases";
import { getEntry, getPage } from "@/content/site-map";
import { pageMetadata } from "@/lib/metadata";
import { Gallery } from "@/components/cases/gallery";
import { CtaVisit } from "@/components/page/cta-visit";
import { PageHero } from "@/components/page/page-hero";
import { RelatedLinks } from "@/components/page/related-links";
import { Eyebrow } from "@/components/ui/eyebrow";

const page = getPage("smile-gallery")!;
const entry = getEntry("smile-gallery")!;

export const metadata = pageMetadata({
  title: page.metaTitle,
  description:
    "Real before-and-after smiles from Aura Family & Implant Dentistry in Feasterville, PA: full-arch implants, smile makeovers, crowns and teeth whitening.",
  path: "/smile-gallery",
});

export default function SmileGalleryPage() {
  return (
    <>
      <PageHero
        entry={entry}
        page={{
          ...page,
          lead: "Real before-and-after photos of patients treated at our practice, from full-arch implants to smile makeovers and whitening.",
        }}
        jumps={[{ href: "#gallery", label: "Browse cases" }]}
      />
      <section id="gallery" className="scroll-mt-header border-t border-line section">
        <div className="container-site">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Eyebrow center>Real patient results</Eyebrow>
            <h2 className="mt-5 type-h2">
              Every case is a <em>real patient</em>
            </h2>
            <p className="mt-5 max-w-2xl type-body">
              Only genuine patient cases from our practice appear here. Drag a photo to compare
              before and after. Individual results vary.
            </p>
          </div>
          <div className="mt-10">
            <Gallery items={cases} />
          </div>
        </div>
      </section>
      <RelatedLinks entry={entry} related={page.related} />
      <CtaVisit title={page.ctaTitle} />
    </>
  );
}
