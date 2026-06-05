import { FixedSocialDock } from "@/components/brand/FixedSocialDock";
import { LogoFragmentLayerDeferred } from "@/components/product/LogoFragmentLayerDeferred";
import { StickyLaunchBar } from "@/components/conversion/StickyLaunchBar";
import { SiteNav } from "@/components/layout/SiteNav";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { DifferenceSection } from "@/components/sections/DifferenceSection";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InsideSoldiumSection } from "@/components/sections/InsideSoldiumSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { StorySection } from "@/components/sections/StorySection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TrustSection } from "@/components/sections/TrustSection";

export function LandingPage() {
  return (
    <div className="relative">
      <LogoFragmentLayerDeferred />
      <div className="relative z-10">
        <SiteNav />
        <StickyLaunchBar />
        <FixedSocialDock />
        <main className="pb-[4.5rem] sm:pb-0">
          <HeroSection />
          <SectionDivider />
          <InsideSoldiumSection />
          <SectionDivider />
          <StorySection />
          <SectionDivider />
          <EcosystemSection />
          <SectionDivider />
          <DifferenceSection />
          <SectionDivider />
          <WhyChooseSection />
          <SectionDivider />
          <JourneySection />
          <SectionDivider />
          <TrustSection />
          <SectionDivider />
          <FinalCTASection />
          <FooterSection />
        </main>
      </div>
    </div>
  );
}
