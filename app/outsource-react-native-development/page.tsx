import type { Metadata } from "next";
import OutsourceReactNativeContent from "@/components/outsource-react-native-development/OutsourceReactNativeContent";
import { faqItems } from "@/components/outsource-react-native-development/data/outsource-react-native-data";
import JsonLd from "@/components/seo/JsonLd";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  SITE_NAME,
  SITE_URL,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from "@/lib/seo";

const description =
  "Outsource React Native development to DEVTYX for fast, cross-platform iOS and Android apps. Dedicated React Native developers, consulting, and full-cycle delivery.";

export const metadata: Metadata = buildMetadata({
  title: "Outsource React Native Development | Dedicated iOS & Android Team – DEVTYX",
  description,
  path: "/outsource-react-native-development",
  image: "/images/native-app/01-hero-native-mobile-app-development.webp",
  keywords: [
    "outsource react native development",
    "react native outsourcing",
    "react native development outsourcing",
    "outsource react native app development services",
    "outsource react native developers",
    "react native consulting and outsourcing services",
    "outsourced react native development",
  ],
});

export default function OutsourceReactNativeDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Mobile & Experience", path: "/services/mobile-experience" },
          { name: "Outsource React Native Development", path: "/outsource-react-native-development" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Outsource React Native Development",
          description,
          url: `${SITE_URL}/outsource-react-native-development`,
          image: `${SITE_URL}/images/native-app/01-hero-native-mobile-app-development.webp`,
          provider: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            foundingDate: "2021",
            email: BUSINESS_EMAIL,
            telephone: BUSINESS_PHONE,
          },
          areaServed: "Worldwide",
          serviceType: "React Native Development Outsourcing",
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
      <OutsourceReactNativeContent />
    </>
  );
}
