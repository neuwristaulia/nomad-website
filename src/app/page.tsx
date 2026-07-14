import { SectionHero } from "@/components/sections/SectionHero";
import { SectionAbout } from "@/components/sections/SectionAbout";
import { SectionServices } from "@/components/sections/SectionServices";
import { SectionPortfolio } from "@/components/sections/SectionPortfolio";
import { SectionPricing } from "@/components/sections/SectionPricing";
import { SectionCareer } from "@/components/sections/SectionCareer";
import { SectionTestimonials } from "@/components/sections/SectionTestimonials";
import { SectionContact } from "@/components/sections/SectionContact";

export default function Home() {
  return (
    <>
      <SectionHero />
      <SectionAbout />
      <SectionServices />
      <SectionPortfolio />
      <SectionPricing />
      <SectionCareer />
      <SectionTestimonials />
      <SectionContact />
    </>
  );
}
