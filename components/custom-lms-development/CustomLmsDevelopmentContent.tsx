import LmsComparisonSection from "./sections/LmsComparisonSection";
import LmsCtaSection from "./sections/LmsCtaSection";
import LmsFaqSection from "./sections/LmsFaqSection";
import LmsHeroSection from "./sections/LmsHeroSection";
import LmsIntegrationsAudienceSection from "./sections/LmsIntegrationsAudienceSection";
import LmsOffshoreWorkSection from "./sections/LmsOffshoreWorkSection";
import LmsPricingProcessSection from "./sections/LmsPricingProcessSection";
import LmsServicesFeaturesSection from "./sections/LmsServicesFeaturesSection";
import LmsWhatIsSection from "./sections/LmsWhatIsSection";
import LmsWhyChecklistSection from "./sections/LmsWhyChecklistSection";

export default function CustomLmsDevelopmentContent() {
  return (
    <div className="min-h-screen">
      <main>
        <LmsHeroSection />
        <LmsWhatIsSection />
        <LmsComparisonSection />
        <LmsServicesFeaturesSection />
        <LmsIntegrationsAudienceSection />
        <LmsPricingProcessSection />
        <LmsOffshoreWorkSection />
        <LmsWhyChecklistSection />
        <LmsFaqSection />
        <LmsCtaSection />
      </main>
    </div>
  );
}
