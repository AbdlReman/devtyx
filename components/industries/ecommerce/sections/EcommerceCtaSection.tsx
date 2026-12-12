import Link from "next/link";
import { BUSINESS_EMAIL, BUSINESS_PHONE, BUSINESS_PHONE_E164 } from "@/lib/seo";

export default function EcommerceCtaSection() {
  return (
    <div className="dark-cta-band">
      <div className="brelyx-container">
        <h2 className="dark-cta-h2">Ready to Build a Faster, Higher-Converting Online Store?</h2>
        <p
          style={{
            color: "rgba(255,255,255,0.72)",
            fontSize: "0.97rem",
            lineHeight: 1.8,
            maxWidth: "560px",
            margin: "0 auto 2rem",
          }}
        >
          Whether you&apos;re launching from scratch or upgrading an existing store, we&apos;ll review
          your goals and give you a clear roadmap.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          <Link href="/contact" className="dark-cta-btn">
            Request Your Free Store Audit →
          </Link>
        </div>
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem" }}>
          <a href={`mailto:${BUSINESS_EMAIL}`} style={{ color: "inherit" }}>
            {BUSINESS_EMAIL}
          </a>
          {" · "}
          <a href={`tel:${BUSINESS_PHONE_E164}`} style={{ color: "inherit" }}>
            {BUSINESS_PHONE}
          </a>
        </p>
      </div>
    </div>
  );
}
