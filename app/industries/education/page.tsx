import type { Metadata } from "next";
import EducationContent from "@/components/industries/education/EducationContent";
import { brCollinsImage, faqItems } from "@/components/industries/education/data/education-data";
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
  title: "Education & eLearning Website Development Services | Custom LMS & Portals | DEVTYX",
  description:
    "Fast, accessible websites, custom LMS platforms, and enrollment portals for schools, training institutes, and EdTech companies. Built for SEO and growth by DEVTYX.",
  path: "/industries/education",
  image: brCollinsImage,
  keywords: [
    "education website development",
    "eLearning website",
    "custom LMS development",
    "course portal",
    "school website",
    "enrollment website",
  ],
});

export default function EducationIndustryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: "Education Website Development", path: "/industries/education" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Education & eLearning Website Development",
          description:
            "Fast, accessible websites, custom LMS platforms, and enrollment portals for schools, training institutes, and EdTech companies.",
          url: `${SITE_URL}/industries/education`,
          image: brCollinsImage,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            foundingDate: "2021",
            email: BUSINESS_EMAIL,
            telephone: BUSINESS_PHONE,
          },
          areaServed: "Worldwide",
          serviceType: "Education Website Development",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <EducationContent />
    </>
  );
}
