import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllProjects } from "@/lib/models/project";
import { getAllServices, getServicePath } from "@/lib/data/services";
import { getAllBlogPosts } from "@/lib/models/blog";
import { slugify } from "@/lib/slugify";

// Without this, Next prerenders sitemap.xml once at build time and caches
// it — projects/services/posts added afterward via the admin panel never
// show up until the next deploy. Forcing dynamic re-fetches on every
// request instead.
export const dynamic = "force-dynamic";

function uniqueSlugRoutes<T extends { slug: string }>(
  records: T[],
  toUrl: (record: T) => MetadataRoute.Sitemap[number]
): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const routes: MetadataRoute.Sitemap = [];
  for (const record of records) {
    if (!record.slug || seen.has(record.slug)) continue;
    seen.add(record.slug);
    routes.push(toUrl(record));
  }
  return routes;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/reviews",
    "/contact",
    "/services",
    "/enterprise-app-development",
    "/software-development-partner",
    "/custom-web-development-services",
    "/web-design-services",
    "/custom-ecommerce-website-development-services",
    "/outsource-react-development",
    "/outsource-react-native-development",
    "/custom-lms-development",
    "/crm-software-development",
    "/crowdfunding-website-development",
    "/industries",
    "/industries/ecommerce",
    "/industries/construction",
    "/industries/healthcare-medical",
    "/industries/fashion-beauty",
    "/industries/real-estate",
    "/industries/education",
    "/portfolio",
    "/blog",
    "/music-app-developers",
    "/grocery-app-development",
    "/salon-app-development",
    "/hybrid-app-development",
    "/native-app-development",
    "/mobile-app-consultation",
    "/app-development-for-startups",
    "/privacy-policy",
    "/terms-of-service",
    "/refund-policy",
    "/client-agreement",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  // Dynamic routes depend on the database; if it's unreachable at build/
  // request time, fall back to the static routes rather than failing the
  // whole sitemap (and taking search engines' view of the site down with it).
  const [projectsResult, postsResult] = await Promise.allSettled([
    getAllProjects(),
    getAllBlogPosts(),
  ]);
  const projects = projectsResult.status === "fulfilled" ? projectsResult.value : [];
  const services = getAllServices();
  const posts = postsResult.status === "fulfilled" ? postsResult.value : [];

  const projectRoutes = uniqueSlugRoutes(
    projects.map((project) => ({ ...project, slug: slugify(project.slug) })),
    (project) => ({
      url: `${SITE_URL}/portfolio/${project.slug}`,
      lastModified: new Date(),
    })
  );

  const serviceRoutes = uniqueSlugRoutes(
    services.filter((service) => service.slug !== "web-design-services"),
    (service) => ({
      url: `${SITE_URL}${getServicePath(service.slug)}`,
      lastModified: new Date(),
    })
  );

  const blogRoutes = uniqueSlugRoutes(posts, (post) => {
    const lastModified = new Date(post.date);
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: Number.isNaN(lastModified.getTime()) ? new Date() : lastModified,
    };
  });

  return [...staticRoutes, ...projectRoutes, ...serviceRoutes, ...blogRoutes];
}
