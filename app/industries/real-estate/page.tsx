import type { Metadata } from "next";
import RealEstateContent from "@/components/industries/real-estate/RealEstateContent";
import { faqItems } from "@/components/industries/real-estate/data/real-estate-data";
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

const ogImage = "/images/industries/NODEPROPTECT.jpg";

export const metadata: Metadata = buildMetadata({
  title: "Real Estate & PropTech Website Development Services | Property Portals & SEO | DEVTYX",
  description:
    "Custom real estate websites, property listing portals, PropTech platforms, and local SEO for brokerages, developers, and agencies. Built for speed by DEVTYX.",
  path: "/industries/real-estate",
  image: ogImage,
  keywords: [
    "real estate website development",
    "PropTech development",
    "property listing portal",
    "brokerage website",
    "real estate SEO",
    "property management portal",
  ],
});

export default function RealEstateIndustryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: "Real Estate Website Development", path: "/industries/real-estate" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Real Estate & PropTech Website Development",
          description:
            "Custom real estate websites, property listing portals, PropTech platforms, and local SEO for brokerages, developers, and agencies.",
          url: `${SITE_URL}/industries/real-estate`,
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
          serviceType: "Real Estate Website Development",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <RealEstateContent />
    </>
  );
}
