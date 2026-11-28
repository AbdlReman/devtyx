import type { Metadata } from "next";
import CrmSoftwareDevelopmentContent from "@/components/crm-software-development/CrmSoftwareDevelopmentContent";
import { faqItems } from "@/components/crm-software-development/data/crm-software-development-data";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "CRM Software Development Company | Custom CRM",
  description:
    "DEVTYX is a CRM software development company. Custom CRM development with integrations, automation and mobile. You own the code. Get a free quote.",
  path: "/crm-software-development",
  image: "/images/crm/crm-software-development-hero.jpg",
  keywords: [
    "crm software development",
    "crm software development company",
    "custom crm development",
    "crm development company",
    "crm development services",
    "hire dedicated crm software developer",
    "custom crm",
  ],
});

export default function CrmSoftwareDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "CRM Software Development", path: "/crm-software-development" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "CRM Software Development",
          description:
            "Custom CRM software development — pipelines, automations, integrations, dashboards, portals and mobile apps on a codebase you own.",
          url: `${SITE_URL}/crm-software-development`,
          image: `${SITE_URL}/images/crm/crm-software-development-hero.jpg`,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <CrmSoftwareDevelopmentContent />
    </>
  );
}
