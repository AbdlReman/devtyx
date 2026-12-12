import type { Metadata } from "next";
import IndustryLanding from "@/components/industries/hub/IndustryLanding";
import { coreIndustries } from "@/components/industries/hub/data/industries-hub-data";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

const industry = coreIndustries.find((item) => item.href === "/industries/healthcare-medical")!;

export const metadata: Metadata = buildMetadata({
  title: industry.seoTitle,
  description: industry.seoDescription,
  path: industry.href,
  image: industry.image,
});

export default function HealthcareIndustryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.title, path: industry.href },
        ])}
      />
      <IndustryLanding industry={industry} />
    </>
  );
}
