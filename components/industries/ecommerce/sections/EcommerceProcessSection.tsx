import { processSteps } from "../data/ecommerce-data";

export default function EcommerceProcessSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Process</div>
          </div>
          <h2 className="lt-h2">Our 5-Step eCommerce Process</h2>
          <p className="lt-lead">
            From store audit to launch, then the CRO, SEO, and feature work that continues as the
            catalog grows.
          </p>
        </div>

        <div
          className="lt-process-grid"
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          }}
        >
          {processSteps.map((step) => (
            <div key={step.step} className="lt-why-card">
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: "#6C4CFF",
                  marginBottom: "0.65rem",
                }}
              >
                {step.step}
              </div>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.5rem" }}>
                {step.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
