import type { Metadata } from "next";
import CustomLmsDevelopmentContent from "@/components/custom-lms-development/CustomLmsDevelopmentContent";
import { faqItems } from "@/components/custom-lms-development/data/custom-lms-development-data";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Custom LMS Development Company & Software",
  description:
    "DEVTYX is a custom LMS development company. Custom LMS software development with SCORM, xAPI, Zoom, SSO and Stripe. You own the code. Get a free quote.",
  path: "/custom-lms-development",
  image: "/images/services/web.jpg",
  keywords: [
    "custom lms development",
    "custom lms software development",
    "custom lms development companies",
    "lms development company",
    "custom learning management system",
    "lms companies in india",
    "lms companies in pakistan",
    "SCORM LMS development",
    "xAPI LMS",
  ],
});

export default function CustomLmsDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Custom LMS Development", path: "/custom-lms-development" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Custom LMS Development",
          description:
            "Custom LMS software development for learning platforms you own — SCORM, xAPI, live classes, analytics, SSO, payments and mobile apps.",
          url: `${SITE_URL}/custom-lms-development`,
          image: `${SITE_URL}/images/services/web.jpg`,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <CustomLmsDevelopmentContent />
    </>
  );
}
