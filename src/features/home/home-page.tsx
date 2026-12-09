import { FaqSection } from "@/features/home/faq-section";
import { HeroBento } from "@/features/home/hero-bento";
import { HeroSection } from "@/features/home/hero-section";
import { InstitutionsSection } from "@/features/home/institutions-section";
import { JobReadySection } from "@/features/home/job-ready-section";
import { PlacementSection } from "@/features/home/placement-section";
import { PricingSection } from "@/features/home/pricing-section";
import { TracksSection } from "@/features/home/tracks-section";

export const HomePage = () => {
  return (
    <>
      <HeroSection />
      <HeroBento />
      <InstitutionsSection />
      <TracksSection />
      <JobReadySection />
      <PlacementSection />
      <PricingSection />
      <FaqSection />
    </>
  );
};
