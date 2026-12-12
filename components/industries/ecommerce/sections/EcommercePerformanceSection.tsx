import { performancePillars } from "../data/ecommerce-data";

export default function EcommercePerformanceSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Performance</div>
          </div>
          <h2 className="lt-h2">Engineered for Speed, Search, and Sales</h2>
          <p className="lt-lead">
            Product pages, checkout, technical SEO, and the integrations that keep inventory and
            orders in sync after launch.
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
          {performancePillars.map((item, index) => (
            <div key={item.title} className="lt-why-card">
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: "#6C4CFF",
                  marginBottom: "0.65rem",
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </div>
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
