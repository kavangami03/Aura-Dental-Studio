import { pageMetadata } from "@/lib/metadata";
import { site } from "@/config/site";
import { homeFaqs } from "@/content/home";
import { EmergencyBand } from "@/components/home/emergency-band";
import { FirstVisit } from "@/components/home/first-visit";
import { FullArchFeature } from "@/components/home/full-arch-feature";
import { HomeHero } from "@/components/home/home-hero";
import { Resources } from "@/components/home/resources";
import { SmileResults } from "@/components/home/smile-results";
import { Treatments } from "@/components/home/treatments";
import { Visit } from "@/components/home/visit";
import { Welcome } from "@/components/home/welcome";
import { WhyAura } from "@/components/home/why-aura";
import { FaqSection } from "@/components/page/faq-section";

export const metadata = {
  ...pageMetadata({
    title: site.title,
    description:
      "Family, cosmetic and implant dentistry in Feasterville, PA. Meet Dr. Aarti Lala and Dr. Krunal Patel, see real patient results, and call (215) 357-1306 to book.",
    path: "/",
  }),
  title: { absolute: site.title },
};

/**
 * Home: orient (hero) → who we are (welcome) → what we do (treatments) → signature work
 * (full-arch) → why us → proof (real results) → how it works (first visit) → urgent help
 * (emergency) → answers (FAQ) → resources → visit.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Welcome />
      <Treatments />
      <FullArchFeature />
      <WhyAura />
      <SmileResults />
      <FirstVisit />
      <EmergencyBand />
      <div className="border-t border-line">
        <FaqSection
          eyebrow="Common questions"
          title="Questions patients ask before their first visit"
          faqs={homeFaqs}
        />
      </div>
      <Resources />
      <Visit />
    </>
  );
}
