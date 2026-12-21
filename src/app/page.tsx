import { pageMetadata } from "@/lib/metadata";
import { site } from "@/config/site";
import { Dentists } from "@/components/home/dentists";
import { FullArchFeature } from "@/components/home/full-arch-feature";
import { HomeHero } from "@/components/home/home-hero";
import { Resources } from "@/components/home/resources";
import { SmileResults } from "@/components/home/smile-results";
import { Treatments } from "@/components/home/treatments";
import { Visit } from "@/components/home/visit";
import { Welcome } from "@/components/home/welcome";
import { WhyAura } from "@/components/home/why-aura";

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
 * Home, following the client's reference site (mathesondentistry.com) section by section:
 * hero with three "get started" cards → intro → smile gallery → what we do (four services) →
 * the team → why choose us → "am I a good candidate for implants?" → map & visit → dental
 * resources. Reference sections that need content the practice has not supplied yet
 * (testimonials, community, associations, office photos) are left out until it arrives.
 * Hairlines separate neighbouring sections that share a background.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Welcome />
      <SmileResults />
      <div className="border-t border-line">
        <Treatments />
      </div>
      <Dentists />
      <div className="border-t border-line">
        <WhyAura />
      </div>
      <FullArchFeature />
      <Visit />
      <Resources />
    </>
  );
}
