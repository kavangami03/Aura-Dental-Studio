import Link from "next/link";
import { ArrowRight, Phone, Plus, TriangleAlert } from "lucide-react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FaqKeepOpen } from "@/components/page/faq-keep-open";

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

/**
 * Emergency: an "emergency ticket" on the navy band. A cream ticket split by dashed tear lines
 * with cut-out notches: pulsing call button | message + big number | first-aid tips (expand on
 * tap: one always open, smooth height; same behaviour as the FAQ). The 911 note sits under the ticket. Stacks into a vertical ticket on phones.
 */
export function EmergencyBand() {
  return (
    <section className="section-sm theme-brand">
      <div className="container-site">
        <div className="grid grid-cols-[minmax(0,0.75fr)_auto_minmax(0,1.6fr)_auto_minmax(0,1.25fr)] rounded-card bg-canvas theme-light max-bp992:grid-cols-1">
          <div className="flex flex-col items-center justify-center gap-5 p-[clamp(1.5rem,1rem+1.5vw,2.5rem)] text-center max-bp992:flex-row max-bp992:justify-start max-bp992:text-left">
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.contact.phone}`}
              className="pulse-ring flex size-[clamp(4.5rem,3.5rem+2.5vw,6.5rem)] shrink-0 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 hover:scale-105"
            >
              <Phone aria-hidden className="size-[42%]" />
            </a>
            <p className="type-eyebrow">
              Tap to call
              <span className="mt-1 block font-sans text-small font-normal tracking-normal text-copy normal-case">
                Talk through your symptoms
              </span>
            </p>
          </div>

          <div aria-hidden className="ticket-perf" />

          <div className="p-[clamp(1.5rem,1rem+2vw,3rem)]">
            <Eyebrow>Dental emergencies</Eyebrow>
            <h2 className="mt-4 type-h3">
              Tooth pain or a broken tooth? <em>Call us first</em>
            </h2>
            <a
              href={site.phoneHref}
              className="mt-4 block font-display text-h2 leading-tight text-primary underline-offset-[6px] hover:underline"
            >
              {site.contact.phone}
            </a>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={site.phoneHref}>
                <Phone aria-hidden />
                Call now
              </Button>
              <Link
                href="/emergency-dentist"
                className="inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink underline-offset-4 hover:underline"
              >
                Emergency dentistry guide <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>

          <div aria-hidden className="ticket-perf" />

          <div className="flex flex-col justify-center p-[clamp(1.5rem,1rem+2vw,3rem)]">
            <p className="type-eyebrow">First aid while you call</p>
            <ul id="first-aid" className="mt-4 border-t border-line-strong">
              {tips.map((t, i) => (
                <li key={t.title} className="border-b border-line-strong">
                  <details name="first-aid" open={i === 0} className="group faq-item">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 py-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      <span
                        aria-hidden
                        className="w-5 shrink-0 font-display font-normal text-heading-em italic"
                      >
                        {i + 1}
                      </span>
                      <span className="flex-1">{t.title}</span>
                      <Plus
                        aria-hidden
                        className="size-4 shrink-0 text-eyebrow transition-transform duration-300 group-open:rotate-45"
                      />
                    </summary>
                    <p className="faq-answer pb-4 pl-8 type-body">{t.text}</p>
                  </details>
                </li>
              ))}
            </ul>
            <FaqKeepOpen id="first-aid" />
          </div>
        </div>

        <p className="mt-6 flex items-start justify-center gap-3 text-center text-small text-ink max-bp576:justify-start max-bp576:text-left max-bp576:text-body">
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
          Trouble breathing or swallowing, uncontrolled bleeding, or fast-spreading swelling needs
          emergency medical care: call 911 or go to the nearest emergency room.
        </p>
      </div>
    </section>
  );
}
