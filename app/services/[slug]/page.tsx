import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetailContent from "@/components/services/ServiceDetailContent";
import { getAllServices, getServiceBySlug, getServicePath } from "@/lib/data/services";
import { getPackagesByServiceSlug } from "@/lib/data/packages";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return getAllServices()
    .filter((service) => service.slug !== "web-design-services")
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service || service.slug === "web-design-services") return {};
  return buildMetadata({
    title: service.seoTitle ?? service.title,
    description: service.seoDescription ?? service.description,
    path: getServicePath(service.slug),
    image: service.image,
    keywords: [service.category, service.title],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service || service.slug === "web-design-services") notFound();
  const packages = getPackagesByServiceSlug(service.slug);
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: getServicePath(service.slug) },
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
