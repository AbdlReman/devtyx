import type { Metadata } from "next";
import IndustriesHubContent from "@/components/industries/hub/IndustriesHubContent";
import { coreIndustries, industryFaqs } from "@/components/industries/hub/data/industries-hub-data";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve | Custom Web, App & eCommerce Development | DEVTYX",
  description:
    "DEVTYX builds fast, SEO-ready websites, mobile apps, and custom software for eCommerce, construction, healthcare, fashion, real estate, and education.",
  path: "/industries",
  image: "/images/industries/valuesurgical.jpg",
  keywords: [
    "industry web development",
    "ecommerce development",
    "construction website development",
    "healthcare website development",
    "fashion ecommerce",
    "real estate website development",
    "education LMS development",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <JsonLd data={faqJsonLd(industryFaqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Industries DEVTYX serves",
          itemListElement: coreIndustries.map((industry, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: industry.title,
            url: `${SITE_URL}${industry.href}`,
          })),
        }}
      />
      <IndustriesHubContent />
    </>
  );
}
