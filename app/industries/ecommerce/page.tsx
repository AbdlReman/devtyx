import type { Metadata } from "next";
import EcommerceContent from "@/components/industries/ecommerce/EcommerceContent";
import { faqItems } from "@/components/industries/ecommerce/data/ecommerce-data";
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
  title: "eCommerce Website Development Services | Shopify & Custom Stores | DEVTYX",
  description:
    "High-converting Shopify and custom eCommerce websites built for speed, SEO, and mobile sales. Work with DEVTYX to launch or scale your online store.",
  path: "/industries/ecommerce",
  image: "/images/services/web.jpg",
  keywords: [
    "ecommerce website development",
    "Shopify development",
    "Shopify Plus",
    "custom ecommerce website",
    "D2C store development",
    "multi-vendor marketplace",
    "B2B ecommerce portal",
    "ecommerce migration",
    "ecommerce SEO",
  ],
});

export default function EcommerceIndustryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: "eCommerce Website Development", path: "/industries/ecommerce" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "eCommerce Website Development",
          description:
            "Shopify and custom eCommerce websites built for speed, SEO, and mobile sales, including D2C stores, marketplaces, B2B portals, and migrations.",
          url: `${SITE_URL}/industries/ecommerce`,
          image: `${SITE_URL}/images/services/web.jpg`,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            foundingDate: "2021",
            email: BUSINESS_EMAIL,
            telephone: BUSINESS_PHONE,
          },
          areaServed: "Worldwide",
          serviceType: "eCommerce Website Development",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <EcommerceContent />
    </>
  );
}
