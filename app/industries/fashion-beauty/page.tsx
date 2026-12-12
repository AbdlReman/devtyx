import type { Metadata } from "next";
import FashionContent from "@/components/industries/fashion/FashionContent";
import { faqItems } from "@/components/industries/fashion/data/fashion-data";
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

const ogImage = "/images/industries/ecommerce/clean-portfolio-showcase-image-2.jpg";

export const metadata: Metadata = buildMetadata({
  title: "Fashion & Beauty Website Development Services | Shopify & Custom Stores | DEVTYX",
  description:
    "High-converting Shopify stores, custom eCommerce websites, and salon booking platforms for fashion, apparel, skincare, and beauty brands. Built for speed by DEVTYX.",
  path: "/industries/fashion-beauty",
  image: ogImage,
  keywords: [
    "fashion website development",
    "beauty ecommerce",
    "Shopify store development",
    "apparel website",
    "salon booking website",
    "skincare store",
  ],
});

export default function FashionIndustryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: "Fashion & Beauty Website Development", path: "/industries/fashion-beauty" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Fashion & Beauty Website Development",
          description:
            "High-converting Shopify stores, custom eCommerce websites, and salon booking platforms for fashion, apparel, skincare, and beauty brands.",
          url: `${SITE_URL}/industries/fashion-beauty`,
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
          serviceType: "Fashion and Beauty Website Development",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <FashionContent />
    </>
  );
}
