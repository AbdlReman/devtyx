import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const DISALLOWED_PATHS = ["/admin", "/api", "/login", "/register"];

/** Search and AI crawlers that must be able to read public pages. */
const ALLOWED_CRAWLERS = [
  "OAI-SearchBot",
  "PerplexityBot",
  "Claude-SearchBot",
  "Googlebot",
  "Bingbot",
];

const publicCrawlRule = {
  allow: "/",
  disallow: DISALLOWED_PATHS,
};

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...ALLOWED_CRAWLERS.map((userAgent) => ({
        userAgent,
        ...publicCrawlRule,
      })),
      {
        userAgent: "*",
        ...publicCrawlRule,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
