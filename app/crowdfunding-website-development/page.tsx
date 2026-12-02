import type { Metadata } from "next";
import CrowdfundingWebsiteDevelopmentContent from "@/components/crowdfunding-website-development/CrowdfundingWebsiteDevelopmentContent";
import { faqItems } from "@/components/crowdfunding-website-development/data/crowdfunding-website-development-data";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Crowdfunding Website Development Company",
  description:
    "DEVTYX builds custom crowdfunding websites and platforms: donation, reward and equity models, secure payments, KYC and admin tools. Get a free quote.",
  path: "/crowdfunding-website-development",
  image: "/images/crowdfunding/professional-hero-image-1.jpg",
  keywords: [
    "crowdfunding website development",
    "crowdfunding platform development",
    "crowdfunding software development",
    "build a crowdfunding website",
    "Kickstarter clone",
    "donation crowdfunding platform",
    "reward-based crowdfunding platform",
    "equity crowdfunding platform development",
  ],
});

export default function CrowdfundingWebsiteDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Crowdfunding Website Development", path: "/crowdfunding-website-development" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Crowdfunding Website Development",
          alternateName: [
            "Crowdfunding Platform Development",
            "Crowdfunding Software Development",
          ],
          description:
            "Custom crowdfunding websites and platforms for donation, reward and equity models — secure payments, KYC, campaign tools and admin dashboards.",
          url: `${SITE_URL}/crowdfunding-website-development`,
          image: `${SITE_URL}/images/crowdfunding/professional-hero-image-1.jpg`,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <CrowdfundingWebsiteDevelopmentContent />
    </>
  );
}
