import type { Metadata } from "next";
import HealthcareContent from "@/components/industries/healthcare/HealthcareContent";
import { faqItems } from "@/components/industries/healthcare/data/healthcare-data";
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

const ogImage = "/images/industries/valuesurgical.jpg";

export const metadata: Metadata = buildMetadata({
  title: "Healthcare & Medical Website Development Services | Clinic & Surgical SEO | DEVTYX",
  description:
    "Fast, accessible websites and custom digital platforms for clinics, surgeons, and medical suppliers. Build patient trust and grow bookings with DEVTYX.",
  path: "/industries/healthcare-medical",
  image: ogImage,
  keywords: [
    "healthcare website development",
    "medical website design",
    "clinic SEO",
    "surgical instrument catalogue",
    "patient booking website",
    "medical practice website",
  ],
});

export default function HealthcareIndustryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: "Healthcare Website Development", path: "/industries/healthcare-medical" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Healthcare & Medical Website Development",
          description:
            "Fast, accessible websites and custom digital platforms for clinics, surgeons, and medical suppliers.",
          url: `${SITE_URL}/industries/healthcare-medical`,
          image: `${SITE_URL}${ogImage}`,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            foundingDate: "2021",
            email: BUSINESS_EMAIL,
            telephone: BUSINESS_PHONE,
          },
          areaServed: "Worldwide",
          serviceType: "Healthcare Website Development",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <HealthcareContent />
    </>
  );
}
