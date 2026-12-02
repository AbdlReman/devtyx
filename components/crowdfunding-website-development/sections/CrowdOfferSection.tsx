import { offerCards } from "../data/crowdfunding-website-development-data";

export default function CrowdOfferSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">What We Offer</div>
          </div>
          <h2 className="lt-h2">Professional Crowdfunding Solutions</h2>
          <p className="lt-lead">
            Campaign tools, payments, community features and the work that continues after a
            campaign closes — scoped to your model.
          </p>
        </div>

        <div
          style={{
            borderRadius: "1.5rem",
            overflow: "hidden",
            border: "1px solid #E5E7EB",
            boxShadow: "0 20px 50px rgba(108,76,255,0.1)",
            marginBottom: "2.75rem",
            background: "#0B1220",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/crowdfunding/clean-feature-illustration-absolutely-2.jpg"
            alt="Crowdfunding platform features: campaigns, rewards, payments and community tools"
            width={1600}
            height={900}
            loading="lazy"
            style={{ width: "100%", height: "auto", maxWidth: "100%", display: "block" }}
          />
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          }}
        >
          {offerCards.map((card) => (
            <div key={card.title} className="lt-why-card">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.55rem" }}>
                {card.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "0.85rem" }}>
                {card.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {card.tags.map((tag) => (
                  <span key={tag} className="lt-tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
