import servicesJson from "./services.json";
import type { ServiceDetail } from "@/lib/models/service";

export const staticServices: ServiceDetail[] = servicesJson as ServiceDetail[];

export function getAllServices(): ServiceDetail[] {
  return staticServices;
}

export function getServiceBySlug(slug: string): ServiceDetail | null {
  return staticServices.find((service) => service.slug === slug) ?? null;
}

/** Public URL for a service page. Keyword landing pages can sit at the site root. */
export function getServicePath(slug: string): string {
  if (slug === "web-design-services") return "/web-design-services";
  return `/services/${slug}`;
}
