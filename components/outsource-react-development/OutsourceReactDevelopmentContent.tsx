import ReactChooseSection from "./sections/ReactChooseSection";
import ReactCostSection from "./sections/ReactCostSection";
import ReactCtaSection from "./sections/ReactCtaSection";
import ReactEngagementSection from "./sections/ReactEngagementSection";
import ReactFaqSection from "./sections/ReactFaqSection";
import ReactHeroSection from "./sections/ReactHeroSection";
import ReactProcessTechSection from "./sections/ReactProcessTechSection";
import ReactServicesSection from "./sections/ReactServicesSection";
import ReactWhyChooseSection from "./sections/ReactWhyChooseSection";
import ReactWhySection from "./sections/ReactWhySection";
import ReactWorkSection from "./sections/ReactWorkSection";

export default function OutsourceReactDevelopmentContent() {
  return (
    <div className="min-h-screen">
      <main>
        <ReactHeroSection />
        <ReactWhySection />
        <ReactServicesSection />
        <ReactEngagementSection />
        <ReactProcessTechSection />
        <ReactCostSection />
        <ReactChooseSection />
        <ReactWorkSection />
        <ReactWhyChooseSection />
        <ReactFaqSection />
        <ReactCtaSection />
      </main>
    </div>
  );
}
