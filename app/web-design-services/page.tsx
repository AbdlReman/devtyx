import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/ServiceDetailContent";
import { getServiceBySlug, getServicePath } from "@/lib/data/services";
import { getPackagesByServiceSlug } from "@/lib/data/packages";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

const SLUG = "web-design-services";

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug(SLUG);
  if (!service) return {};
  return buildMetadata({
    title: service.seoTitle ?? service.title,
    description: service.seoDescription ?? service.description,
    path: getServicePath(service.slug),
    image: service.image,
    keywords: [
      "web design services",
      "custom web design",
      "WordPress website design",
      "Shopify website design",
      "Wix website design",
      service.title,
    ],
  });
}

export default function WebDesignServicesPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();
  const packages = getPackagesByServiceSlug(service.slug);
  const path = getServicePath(service.slug);
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path },
  ];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbItems)} />
      <JsonLd data={serviceJsonLd(service)} />
      {(service.faqs?.length ?? 0) > 0 && <JsonLd data={faqJsonLd(service.faqs!)} />}
      <ServiceDetailContent service={service} packages={packages} breadcrumbItems={breadcrumbItems} />
    </>
  );
}
