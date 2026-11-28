import CrmComparisonSection from "./sections/CrmComparisonSection";
import CrmCtaSection from "./sections/CrmCtaSection";
import CrmFaqSection from "./sections/CrmFaqSection";
import CrmHeroSection from "./sections/CrmHeroSection";
import CrmIntegrationsSection from "./sections/CrmIntegrationsSection";
import CrmPricingProcessSection from "./sections/CrmPricingProcessSection";
import CrmServicesSection from "./sections/CrmServicesSection";
import CrmWhatIsSection from "./sections/CrmWhatIsSection";
import CrmWorkWhySection from "./sections/CrmWorkWhySection";

export default function CrmSoftwareDevelopmentContent() {
  return (
    <div className="min-h-screen">
      <main>
        <CrmHeroSection />
        <CrmWhatIsSection />
        <CrmComparisonSection />
        <CrmServicesSection />
        <CrmIntegrationsSection />
        <CrmPricingProcessSection />
        <CrmWorkWhySection />
        <CrmFaqSection />
        <CrmCtaSection />
      </main>
    </div>
  );
}
