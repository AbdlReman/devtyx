import type { Metadata } from "next";
import OutsourceReactDevelopmentContent from "@/components/outsource-react-development/OutsourceReactDevelopmentContent";
import { faqItems } from "@/components/outsource-react-development/data/outsource-react-development-data";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  SITE_NAME,
  SITE_URL,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Outsource React JS Development | Dedicated Teams | DEVTYX",
  description:
    "Outsource React JS development to DEVTYX: dedicated React teams, staff augmentation or fixed scope. You own the code. Free discovery call, no obligation.",
  path: "/outsource-react-development",
  image: "/images/services/web.jpg",
  keywords: [
    "outsource react js development",
    "outsource react development",
    "outsource reactjs development",
    "react development outsourcing",
    "hire offshore react developers",
    "react js development company",
    "dedicated react team",
    "react staff augmentation",
    "Next.js development",
    "React Native outsourcing",
  ],
});

export default function OutsourceReactDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Outsource React JS Development", path: "/outsource-react-development" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Outsource React JS Development",
          description:
            "Dedicated React teams, staff augmentation and fixed-scope projects for web apps, Next.js and React Native. You own the code.",
          url: `${SITE_URL}/outsource-react-development`,
          image: `${SITE_URL}/images/services/web.jpg`,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            foundingDate: "2021",
            email: BUSINESS_EMAIL,
            telephone: BUSINESS_PHONE,
          },
          areaServed: "Worldwide",
          serviceType: "React JS Development Outsourcing",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <OutsourceReactDevelopmentContent />
    </>
  );
}
