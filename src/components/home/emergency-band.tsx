import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, TriangleAlert } from "lucide-react";
import emergencyToothache from "@/assets/images/stock/emergency-toothache.jpg";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

/** First-aid guidance quoted from the practice's emergency dentistry page. */
const tips = [
  {
    title: "Knocked-out tooth",
    text: "Hold it by the crown, not the root. Rinse briefly without scrubbing, then reinsert it or keep it in milk and call right away.",
  },
  {
    title: "Broken tooth or lost crown",
    text: "Save any pieces, avoid chewing on that side, and cover sharp edges with dental wax until you are seen.",
  },
  {
    title: "Toothache or swelling",
    text: "Call us to describe your symptoms. Do not place aspirin directly on the gums.",
  },
];

export function EmergencyBand() {
  return (
    <section className="deco deco-marks section-sm">
      <div className="container-site">
        <div className="grid grid-cols-12 overflow-hidden rounded-card border border-line bg-surface">
          <div className="relative col-span-4 min-h-[22rem] max-bp1200:col-span-5 max-bp992:col-span-12 max-bp992:aspect-[16/9] max-bp992:min-h-0">
            <Image
              src={emergencyToothache}
              alt="Woman holding her cheek because of a painful tooth"
              fill
              placeholder="blur"
              sizes="(max-width: 991px) 92vw, 34vw"
              className="object-cover"
              style={{ objectPosition: "50% 30%" }}
            />
          </div>

          <div className="col-span-8 p-[clamp(1.5rem,1rem+2.5vw,3.5rem)] max-bp1200:col-span-7 max-bp992:col-span-12">
            <Eyebrow>Dental emergencies</Eyebrow>
            <h2 className="mt-5 type-h2">
              Tooth pain or a broken tooth? <em>Call us first</em>
            </h2>
            <p className="mt-5 max-w-[46rem] type-body">
              Severe pain, a broken tooth, a lost restoration or swelling may need prompt
              assessment. Call {site.contact.phone} to talk through your symptoms and current
              appointment availability.
            </p>

            <ul className="mt-8 grid grid-cols-3 gap-x-8 gap-y-6 border-t border-line pt-8 max-bp1200:grid-cols-1">
              {tips.map((t) => (
                <li key={t.title}>
                  <h3 className="text-h6 font-semibold text-ink">{t.title}</h3>
                  <p className="mt-2 type-small">{t.text}</p>
                </li>
              ))}
            </ul>

            <p className="mt-8 flex items-start gap-3 rounded-[0.875rem] bg-surface-2 p-4 text-small text-ink">
              <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-eyebrow" />
              Trouble breathing or swallowing, uncontrolled bleeding, or fast-spreading swelling
              needs emergency medical care: call 911 or go to the nearest emergency room.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={site.phoneHref} size="lg">
                <Phone aria-hidden />
                Call {site.contact.phone}
              </Button>
              <Link
                href="/emergency-dentist"
                className="inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline-offset-4 hover:underline"
              >
                Emergency dentistry guide <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
