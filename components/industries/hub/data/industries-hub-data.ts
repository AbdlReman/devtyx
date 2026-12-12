export const industriesHero = {
  eyebrow: "Industries",
  title: "Industries We Serve",
  titleAccent: "We Serve",
  subheadline:
    "Every industry has its own buyers, workflows, and compliance needs. Since 2021, DEVTYX has partnered with businesses across high-growth sectors to build fast, conversion-focused websites, eCommerce stores, and custom software.",
  primaryCta: { label: "Discuss Your Project", href: "/contact" },
  secondaryCta: { label: "Explore Our Portfolio", href: "/portfolio" },
};

export const heroImages = [
  {
    src: "/images/industries/ecommerce/professional-hero-image-1 (1).jpg",
    alt: "eCommerce storefront on a laptop and phone",
    position: "center",
  },
  {
    src: "/images/industries/buildvictoryconstruction.png",
    alt: "Victory Builders construction website",
    position: "top",
  },
  {
    src: "/images/industries/valuesurgical.jpg",
    alt: "Value Surgical instrument catalogue on laptop and phone",
    position: "center",
  },
  {
    src: "/images/industries/ecommerce/clean-portfolio-showcase-image-2.jpg",
    alt: "Branded Thrift fashion store on desktop, tablet, and mobile",
    position: "center",
  },
];

export type FeaturedWork = { title: string; href: string };

export type IndustryCard = {
  title: string;
  href: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  featured: FeaturedWork[];
  cta: string;
};

export const coreIndustries: IndustryCard[] = [
  {
    title: "eCommerce & Retail",
    href: "/industries/ecommerce",
    seoTitle: "eCommerce Website Development Services | Shopify & Custom Stores | DEVTYX",
    seoDescription:
      "High-converting Shopify and custom eCommerce websites built for speed, SEO, and mobile sales. Work with DEVTYX to launch or scale your online store.",
    description:
      "High-converting Shopify stores, custom eCommerce platforms, and D2C storefronts built for mobile speed, technical SEO, and higher sales.",
    image: "/images/industries/ecommerce/professional-hero-image-1 (1).jpg",
    imageAlt: "eCommerce product page on a laptop and phone",
    imagePosition: "center",
    featured: [
      { title: "Al Haram Store", href: "/portfolio/al-haram-store" },
      { title: "IFI Lifestyle", href: "/portfolio/ifi-lifestyle" },
      { title: "Branded Thrift", href: "/portfolio/branded-thrift" },
    ],
    cta: "Explore eCommerce Solutions →",
  },
  {
    title: "Construction & Contracting",
    href: "/industries/construction",
    seoTitle: "Construction Website Design & Development Services | SEO for Contractors | DEVTYX",
    seoDescription:
      "Custom websites and local SEO for construction companies, general contractors, and engineering firms. Win more bids with a fast, credible site built by DEVTYX.",
    description:
      "Credibility-building websites, project showcase portals, and local SEO strategies that help contractors, builders, and engineering firms win higher-value bids.",
    image: "/images/industries/buildvictoryconstruction.png",
    imageAlt: "Victory Builders construction company website",
    imagePosition: "top",
    featured: [
      { title: "Victory Builders", href: "/portfolio/build-victory" },
      { title: "Performa Care Technical Services", href: "/portfolio/performa-care-technical" },
    ],
    cta: "Explore Construction Solutions →",
  },
  {
    title: "Healthcare & Medical",
    href: "/industries/healthcare-medical",
    seoTitle: "Healthcare & Medical Website Development Services | Clinic & Surgical SEO | DEVTYX",
    seoDescription:
      "Fast, accessible websites and custom digital platforms for clinics, surgeons, and medical suppliers. Build patient trust and grow bookings with DEVTYX.",
    description:
      "Patient-friendly clinic websites, medical equipment portals, and online booking experiences built for clarity, accessibility, and search visibility.",
    image: "/images/industries/valuesurgical.jpg",
    imageAlt: "Value Surgical catalogue shown on a laptop and phone",
    imagePosition: "center",
    featured: [
      { title: "ENT & Rhinoplasty Hub", href: "/portfolio/ent-rhinoplasty-hub" },
      { title: "Value Surgical", href: "/portfolio/value-surgical" },
      { title: "MyIDoc USA", href: "/portfolio/myidoc-usa" },
    ],
    cta: "Explore Healthcare Solutions →",
  },
  {
    title: "Fashion & Beauty",
    href: "/industries/fashion-beauty",
    seoTitle: "Fashion & Beauty Website Development Services | Shopify & Custom Stores | DEVTYX",
    seoDescription:
      "High-converting Shopify stores, custom eCommerce websites, and salon booking platforms for fashion, apparel, skincare, and beauty brands. Built for speed by DEVTYX.",
    description:
      "Visual-first online stores, lookbooks, and salon/booking platforms designed to showcase collections and convert mobile shoppers.",
    image: "/images/industries/ecommerce/clean-portfolio-showcase-image-2.jpg",
    imageAlt: "Branded Thrift fashion resale store on desktop and mobile",
    imagePosition: "center",
    featured: [
      { title: "Branded Thrift", href: "/portfolio/branded-thrift" },
      { title: "IFI Lifestyle", href: "/portfolio/ifi-lifestyle" },
    ],
    cta: "Explore Fashion & Beauty Solutions →",
  },
  {
    title: "Real Estate & PropTech",
    href: "/industries/real-estate",
    seoTitle: "Real Estate & PropTech Website Development Services | Property Portals & SEO | DEVTYX",
    seoDescription:
      "Custom real estate websites, property listing portals, PropTech platforms, and local SEO for brokerages, developers, and agencies. Built for speed by DEVTYX.",
    description:
      "Fast property listing platforms, interactive search filters, lead-capture portals, and custom PropTech tools for agencies and developers.",
    image: "/images/industries/NODEPROPTECT.jpg",
    imageAlt: "Node PropTech platform on a laptop and phone",
    imagePosition: "center",
    featured: [
      { title: "Node PropTech", href: "/portfolio/node-proptech" },
      { title: "Victory Builders", href: "/portfolio/build-victory" },
    ],
    cta: "Explore Real Estate Solutions →",
  },
  {
    title: "Education & eLearning",
    href: "/industries/education",
    seoTitle: "Education & eLearning Website Development Services | Custom LMS & Portals | DEVTYX",
    seoDescription:
      "Fast, accessible websites, custom LMS platforms, and enrollment portals for schools, training institutes, and EdTech companies. Built for SEO and growth by DEVTYX.",
    description:
      "Custom LMS platforms, course portals, and institutional websites designed for smooth student enrollment and engaging online learning.",
    image:
      "https://res.cloudinary.com/aa3ibz2c/image/upload/v1788419681/ez-process-solution/ziscyfam2ywgir4m53nb.webp",
    imageAlt: "BR Collins online course store",
    imagePosition: "top",
    featured: [
      { title: "BR Collins", href: "/portfolio/br-collins" },
      { title: "Quran Reading System", href: "/portfolio/quran-reading-system" },
      { title: "Qurvia Islamic Center", href: "/portfolio/qurvia-islamic-center" },
    ],
    cta: "Explore Education Solutions →",
  },
];

export type SectorLink = { label: string; href: string };

export type AdditionalSector = {
  title: string;
  detail: string;
  links: SectorLink[];
};

export const additionalSectors: AdditionalSector[] = [
  {
    title: "Finance & Accounting",
    detail: "Company Books, Crowdfunding platforms",
    links: [
      { label: "Company Books", href: "/portfolio/company-books" },
      { label: "Crowdfunding platforms", href: "/crowdfunding-website-development" },
    ],
  },
  {
    title: "Home & Local Services",
    detail: "LeafEm, on-demand booking apps",
    links: [{ label: "LeafEm", href: "/portfolio/leafem" }],
  },
  {
    title: "Food & Grocery Delivery",
    detail: "Customer, admin, and driver apps for grocery ordering and delivery.",
    links: [{ label: "Grocery app development", href: "/grocery-app-development" }],
  },
  {
    title: "Salons & Wellness",
    detail: "Booking experiences for salons, spas, and wellness businesses.",
    links: [{ label: "Salon app development", href: "/salon-app-development" }],
  },
  {
    title: "B2B SaaS & Startups",
    detail: "Product builds for startups and custom CRM software.",
    links: [
      { label: "App development for startups", href: "/app-development-for-startups" },
      { label: "CRM software development", href: "/crm-software-development" },
    ],
  },
  {
    title: "Matrimonial & Community Platforms",
    detail: "Matching, profiles, and community experiences.",
    links: [{ label: "View matrimonial work", href: "/portfolio/matrimonial" }],
  },
];

export const industryBenefits = [
  {
    title: "Custom Architecture, Never Bloated Templates",
    desc: "Scoped around your customers and workflow, not cookie-cutter themes.",
  },
  {
    title: "Proven Speed & AI-Readiness",
    desc: "Clean, lightweight engineering backed by our own mobile PageSpeed results (100 Performance, 100 SEO, 100 Best Practices, 2/2 Agentic Browsing on devtyx.com).",
  },
  {
    title: "Full-Stack Delivery Under One Roof",
    desc: "Web development, mobile apps, eCommerce, UI/UX design, and technical SEO working together.",
  },
  {
    title: "5+ Years of Hands-On Delivery",
    desc: "Founded in 2021, supporting growing businesses in the US and internationally.",
  },
];

export const industryFaqs = [
  {
    q: "Do you work with industries not listed above?",
    a: "Yes. While we have deep experience in eCommerce, construction, healthcare, fashion, real estate, and education, our engineering process adapts to any B2B or B2C business with custom web, app, or SEO needs.",
  },
  {
    q: "Can you redesign our existing industry website without hurting our Google rankings?",
    a: "Yes. We handle full URL mapping, 301 redirects, technical SEO, and Core Web Vitals optimization so your redesign protects and grows your organic traffic.",
  },
  {
    q: "Do you offer both website development and ongoing SEO?",
    a: "Yes. We build SEO into the foundation of every site and also support ongoing content, technical SEO, and conversion optimization after launch.",
  },
];

export const industriesCta = {
  title: "Not Sure Where to Start?",
  body: "Tell us about your industry and goals—we'll review your current site (or idea) and send back a clear, tailored plan.",
  button: { label: "Get a Free Website Check", href: "/contact" },
};
