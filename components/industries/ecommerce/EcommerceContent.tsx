import EcommerceCtaSection from "./sections/EcommerceCtaSection";
import EcommerceFaqSection from "./sections/EcommerceFaqSection";
import EcommerceHeroSection from "./sections/EcommerceHeroSection";
import EcommerceModelsSection from "./sections/EcommerceModelsSection";
import EcommercePerformanceSection from "./sections/EcommercePerformanceSection";
import EcommercePortfolioSection from "./sections/EcommercePortfolioSection";
import EcommerceProcessSection from "./sections/EcommerceProcessSection";
import EcommerceResourcesSection from "./sections/EcommerceResourcesSection";
import EcommerceWhySection from "./sections/EcommerceWhySection";

export default function EcommerceContent() {
  return (
    <div className="min-h-screen">
      <main>
        <EcommerceHeroSection />
        <EcommerceModelsSection />
        <EcommercePerformanceSection />
        <EcommercePortfolioSection />
        <EcommerceProcessSection />
        <EcommerceWhySection />
        <EcommerceResourcesSection />
        <EcommerceFaqSection />
        <EcommerceCtaSection />
      </main>
    </div>
  );
}
