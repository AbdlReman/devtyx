import QuickInquiryButton from "@/components/contact/QuickInquiryButton";
import { BUSINESS_EMAIL, BUSINESS_PHONE, BUSINESS_PHONE_E164 } from "@/lib/seo";

export default function ReactCtaSection() {
  return (
    <div className="dark-cta-band">
      <div className="brelyx-container">
        <h2 className="dark-cta-h2">Ready to Outsource Your React Development?</h2>
        <p
          style={{
            color: "rgba(255,255,255,0.72)",
            fontSize: "0.97rem",
            lineHeight: 1.8,
            maxWidth: "560px",
            margin: "0 auto 2rem",
          }}
        >
          Tell us about your product, your team and your timeline. We will reply within one business
          day to arrange a free discovery call and give you an honest recommendation on the best
          model, even if that means starting smaller.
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
          <QuickInquiryButton
            className="dark-cta-btn"
            source="Outsource React JS Development"
            defaultMessage="I'd like a free discovery call about outsourcing React JS development. "
          >
            Book a Free Discovery Call →
          </QuickInquiryButton>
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
