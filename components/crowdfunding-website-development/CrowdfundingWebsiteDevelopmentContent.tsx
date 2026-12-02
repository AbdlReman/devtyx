import CrowdCtaSection from "./sections/CrowdCtaSection";
import CrowdFaqSection from "./sections/CrowdFaqSection";
import CrowdHeroSection from "./sections/CrowdHeroSection";
import CrowdOfferSection from "./sections/CrowdOfferSection";
import CrowdPlatformsFeaturesSection from "./sections/CrowdPlatformsFeaturesSection";
import CrowdTechProcessSection from "./sections/CrowdTechProcessSection";
import CrowdWhatIsSection from "./sections/CrowdWhatIsSection";
import CrowdWorkWhySection from "./sections/CrowdWorkWhySection";

export default function CrowdfundingWebsiteDevelopmentContent() {
  return (
    <div className="min-h-screen">
      <main>
        <CrowdHeroSection />
        <CrowdWhatIsSection />
        <CrowdOfferSection />
        <CrowdPlatformsFeaturesSection />
        <CrowdTechProcessSection />
        <CrowdWorkWhySection />
        <CrowdFaqSection />
        <CrowdCtaSection />
      </main>
    </div>
  );
}
