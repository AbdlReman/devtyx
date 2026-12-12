import type { Metadata } from "next";
import CustomEcommerceContent from "@/components/custom-ecommerce/CustomEcommerceContent";
import { faqItems } from "@/components/custom-ecommerce/data/custom-ecommerce-data";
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

const ogImage = "/images/industries/ecommerce/clean-portfolio-style-image-featuring-2.jpg";

export const metadata: Metadata = buildMetadata({
  title: "Custom E-Commerce Website Development Services & Company | DEVTYX",
  description:
    "Looking for a custom e commerce website development company? DEVTYX delivers custom e-commerce website development services—fast storefronts, multi-vendor marketplaces, and B2B/D2C platforms built to scale.",
  path: "/custom-ecommerce-website-development-services",
  image: ogImage,
  keywords: [
    "custom e commerce website development company",
    "custom e commerce website development",
    "custom e-commerce website development",
    "custom e commerce website development services",
    "custom e-commerce website development company",
  ],
});

export default function CustomEcommerceServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Custom Web Development", path: "/custom-web-development-services" },
          {
            name: "Custom E-Commerce Website Development",
            path: "/custom-ecommerce-website-development-services",
          },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Custom E-Commerce Website Development Services",
          description:
            "Custom e-commerce website development services for D2C storefronts, multi-vendor marketplaces, and B2B commerce portals.",
          url: `${SITE_URL}/custom-ecommerce-website-development-services`,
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
          serviceType: "Custom E-Commerce Website Development",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <CustomEcommerceContent />
    </>
  );
}
