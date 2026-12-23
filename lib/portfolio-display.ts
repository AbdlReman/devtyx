import type { Project } from "@/lib/models/project";
import { toUsEnglish } from "@/lib/us-english";

export type CaseStudyCopy = {
  challenge: string;
  solution: string;
  result: string;
};

const TITLE_OVERRIDES: Record<string, string> = {
  myidocusa: "MYiDocUSA",
  leafem: "LeafEM",
};

const TAGLINE_OVERRIDES: Record<string, string> = {
  "al-haram-store": "Multi-Vendor Makeup, Fashion & Watch Marketplace for Pakistan",
  "value-surgical": "Surgical Instruments Catalog & Quote Platform",
};

const LIVE_URL_OVERRIDES: Record<string, string> = {};

const CASE_STUDIES: Record<string, CaseStudyCopy> = {
  myidocusa: {
    challenge:
      "A US oncology coaching practice needed patients to understand virtual hematology-oncology care and book longer consultations without visiting a clinic.",
    solution:
      "We built a Next.js consultation website with service pages, doctor credentials, a three-step booking flow, secure records upload, and a patient portal.",
    result:
      "Patients can review care options and schedule 40–60 minute video sessions from home.",
  },
  "performa-care-technical": {
    challenge:
      "A Dubai cleaning and staff-supply company needed one site that explained every service line and captured quote requests in English and Arabic.",
    solution:
      "We delivered a bilingual service website covering cleaning, manpower, hospitality staffing, and maintenance, with clear inquiry paths.",
    result:
      "Visitors can compare services and request a quote or hire staff in either language.",
  },
  "node-proptech": {
    challenge:
      "A real estate platform needed compliant digital infrastructure for identity checks, asset structuring, and investor management.",
    solution:
      "We built a Next.js platform that combines KYC/AML, SPV structuring, capital workflows, distributions, and investor dashboards.",
    result:
      "Issuers and investors can manage regulated real estate workflows in one product.",
  },
  leafem: {
    challenge:
      "A plant-care business needed one system for customer bookings, staff operations, and day-to-day service management.",
    solution:
      "We built a React Native mobile app and a MERN admin dashboard covering appointments, chats, reviews, coupons, and reports.",
    result:
      "Operators can run plant-care jobs from a single admin view while customers book on mobile.",
  },
  "quran-reading-system": {
    challenge:
      "An Islamic academy needed a clear website that explained Quran programs and converted visitors into trial-class enrollments.",
    solution:
      "We built an education site that presents courses, teaching approach, and enrollment or trial-class calls to action.",
    result:
      "Prospective students can review programs and request a complimentary trial class online.",
  },
  matrimonial: {
    challenge:
      "An Australian community needed a private matrimonial and wedding platform that combined matchmaking with vendor services.",
    solution:
      "We delivered a full-stack platform for profiles, matching, privacy controls, and a wedding vendor directory.",
    result:
      "Members can search for matches and plan wedding services in one product.",
  },
  "company-books": {
    challenge:
      "Growing businesses needed one place to manage inventory, orders, invoices, and users instead of scattered tools.",
    solution:
      "We built a production business-management SaaS with inventory, order, invoice, and user workflows.",
    result:
      "Teams can run daily operations from a single web application.",
  },
  "br-collins": {
    challenge:
      "An education brand needed to sell courses and materials directly while managing subscriptions and learner access.",
    solution:
      "We built a D2C commerce platform with course browsing, checkout, subscriptions, and digital content access.",
    result:
      "Customers can buy educational products and manage learning access online.",
  },
  "ifi-lifestyle": {
    challenge:
      "Independent lifestyle brands in Pakistan needed a trusted marketplace with vendor onboarding and a conversion-focused storefront.",
    solution:
      "We built a multi-vendor Next.js marketplace with seller dashboards, listing approval, flash sales, and Cloudinary media.",
    result:
      "Shoppers can buy across lifestyle categories while vendors manage their own catalogs.",
  },
  "build-victory": {
    challenge:
      "An Oklahoma ICF builder needed a credible website that explained the construction method and generated project inquiries.",
    solution:
      "We built a corporate Next.js site with service pages, project proof, and quote-request forms.",
    result:
      "Homeowners and developers can evaluate ICF services and request a project conversation.",
  },
  "qurvia-islamic-center": {
    challenge:
      "An online academy needed one site for Quran courses and Grade 1–A-Level tuition, with an easy path to a free trial.",
    solution:
      "We built a course website covering Islamic studies, academic tuition, tutor options, and trial-class booking.",
    result:
      "Families can compare programs and book a free trial class online.",
  },
  "value-surgical": {
    challenge:
      "A surgical instrument manufacturer needed a professional B2B catalog where hospitals and clinics could request quotes.",
    solution:
      "We built a Next.js catalog with specialty categories, product pages, a quote builder, checkout, and a downloadable PDF catalog.",
    result:
      "Buyers can browse instruments by specialty and submit bulk quote requests online.",
  },
  "ent-rhinoplasty-hub": {
    challenge:
      "An ENT and facial plastic surgery clinic in Rawalpindi needed patients to understand procedures and request appointments online.",
    solution:
      "We built a medical website with procedure pages, clinic details, results, and an appointment request flow.",
    result:
      "Patients can research treatments and request a clinic appointment from the site.",
  },
  "branded-thrift": {
    challenge:
      "A sneaker reseller needed a trustworthy store for authentic branded shoes, with clear pricing and nationwide delivery in Pakistan.",
    solution:
      "We built a full-stack eCommerce store with category browsing, brand and price filters, sale drops, and checkout.",
    result:
      "Shoppers can find verified branded sneakers and order with free nationwide delivery.",
  },
  "moda-fashion-hub": {
    challenge:
      "A fashion publisher needed more than a single-author blog: multiple writers had to publish while the homepage stayed current.",
    solution:
      "We built a multi-author platform with publisher dashboards, admin moderation, and auto-generated featured and trending sections.",
    result:
      "Writers can publish independently while readers see fresh fashion and beauty stories.",
  },
  "al-haram-store": {
    challenge:
      "Independent sellers needed a reviewed marketplace for makeup, fashion, and watches that shoppers across Pakistan could trust.",
    solution:
      "We built a multi-vendor store with seller registration, listing approval, flash sales, and a mobile-first checkout.",
    result:
      "Customers can shop verified vendor listings, and sellers can manage products after approval.",
  },
};

export function formatCategoryLabel(category: string): string {
  if (!category) return category;
  const isSlug = /^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(category);
  if (!isSlug) return category;
  return category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function rewriteLiveUrl(url?: string): string | undefined {
  if (!url) return url;
  return LIVE_URL_OVERRIDES[url] ?? LIVE_URL_OVERRIDES[url.replace(/\/$/, "")] ?? url;
}

export function getCaseStudyCopy(project: Project): CaseStudyCopy {
  const stored =
    project.challenge && project.solution && project.result
      ? {
          challenge: project.challenge,
          solution: project.solution,
          result: project.result,
        }
      : CASE_STUDIES[project.slug];

  if (stored) {
    return {
      challenge: toUsEnglish(stored.challenge),
      solution: toUsEnglish(stored.solution),
      result: toUsEnglish(stored.result),
    };
  }

  const featureHint = project.features?.[0];
  return {
    challenge: toUsEnglish(project.description || project.tagline),
    solution: toUsEnglish(
      featureHint
        ? `We designed and built ${project.title} with ${featureHint.toLowerCase()}.`
        : `We designed and built ${project.title} as a production ${formatCategoryLabel(project.category).toLowerCase()} product.`
    ),
    result: toUsEnglish(
      project.highlight || `The product launched as a live ${formatCategoryLabel(project.category).toLowerCase()} experience for the client.`
    ),
  };
}

export function presentProject(project: Project): Project {
  const slug = project.slug;
  return {
    ...project,
    title: TITLE_OVERRIDES[slug] ?? project.title,
    tagline: toUsEnglish(TAGLINE_OVERRIDES[slug] ?? project.tagline),
    description: toUsEnglish(project.description),
    longDescription: toUsEnglish(project.longDescription),
    category: formatCategoryLabel(project.category),
    url: rewriteLiveUrl(project.url),
    features: (project.features ?? []).map(toUsEnglish),
    highlight: project.highlight ? toUsEnglish(project.highlight) : project.highlight,
  };
}
