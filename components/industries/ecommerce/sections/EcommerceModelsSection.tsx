import { storeModels } from "../data/ecommerce-data";

export default function EcommerceModelsSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Who We Build For</div>
          </div>
          <h2 className="lt-h2">Tailored Online Stores for Every eCommerce Model</h2>
          <p className="lt-lead">
            Shopify, custom platforms, D2C brands, marketplaces, wholesale portals, and migrations —
            scoped around your catalog and how your customers buy.
          </p>
        </div>

        <div
          className="lt-why-grid"
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          }}
        >
          {storeModels.map((item) => (
            <div key={item.title} className="lt-why-card">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.55rem" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
