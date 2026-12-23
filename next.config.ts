import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    serverActions: {
      // lib/actions/upload.ts allows images up to 8MB, but Next's default
      // Server Action body limit is 1MB — anything larger than that gets
      // rejected by the framework itself with a generic 400, before the
      // upload action's own size check ever runs.
      bodySizeLimit: "10mb",
    },
  },
  images: {
    // Keep the optimizer off. Re-enabling it caused intermittent blank
    // images site-wide (`isn't a valid image … received null`) on local
    // assets under concurrent page loads. Images still render via their
    // original /images/* (and Cloudinary) URLs; arbitrary pasted admin
    // URLs also keep working without a remotePatterns allowlist.
    unoptimized: true,
  },
  async redirects() {
    return [
      // Next.js redirect matching is case-insensitive, so a Matrimonial →
      // matrimonial rule also matches /portfolio/matrimonial and loops.
      // Mixed-case portfolio slugs are canonicalized in app/portfolio/[slug].
      {
        source: "/portfolio/myidoc-usa",
        destination: "/portfolio/myidocusa",
        permanent: true,
      },
      {
        source: "/services/enterprise-app-development",
        destination: "/enterprise-app-development",
        permanent: true,
      },
      {
        source: "/services/software-development-partner",
        destination: "/software-development-partner",
        permanent: true,
      },
      {
        source: "/services/custom-web-development-services",
        destination: "/custom-web-development-services",
        permanent: true,
      },
      {
        source: "/services/custom-lms-development",
        destination: "/custom-lms-development",
        permanent: true,
      },
      {
        source: "/services/crm-software-development",
        destination: "/crm-software-development",
        permanent: true,
      },
      {
        source: "/services/crowdfunding-website-development",
        destination: "/crowdfunding-website-development",
        permanent: true,
      },
      {
        source: "/services/web-design-services",
        destination: "/web-design-services",
        permanent: true,
      },
    ];
  },
  async headers() {
    // Conservative, crawl-safe headers only — no CSP here, since one broad
    // enough to allow GA, the TinyMCE/Cloudinary admin uploads, and
    // arbitrary externally-hosted image URLs would be too permissive to be
    // worth adding, and a tight one risks silently breaking those features.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
