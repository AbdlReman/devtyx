import type { Metadata } from "next";
import ConstructionContent from "@/components/industries/construction/ConstructionContent";
import { faqItems } from "@/components/industries/construction/data/construction-data";
import JsonLd from "@/components/seo/JsonLd";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  SITE_NAME,
  SITE_URL,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Construction Website Design & Development Services | SEO for Contractors | DEVTYX",
  description:
    "Custom websites and local SEO for construction companies, general contractors, and engineering firms. Win more bids with a fast, credible site built by DEVTYX.",
  path: "/industries/construction",
  image: "/images/industries/buildvictoryconstruction.png",
  keywords: [
    "construction website design",
    "construction website development",
    "contractor SEO",
    "local SEO for contractors",
    "general contractor website",
    "construction company website",
  ],
});

export default function ConstructionIndustryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: "Construction Website Development", path: "/industries/construction" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Construction Website Design & Development",
          description:
            "Custom websites and local SEO for construction companies, general contractors, and engineering firms.",
          url: `${SITE_URL}/industries/construction`,
          image: `${SITE_URL}/images/industries/buildvictoryconstruction.png`,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            foundingDate: "2021",
            email: BUSINESS_EMAIL,
            telephone: BUSINESS_PHONE,
          },
          areaServed: "Worldwide",
          serviceType: "Construction Website Development",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <ConstructionContent />
    </>
  );
}
