import Link from "next/link";
import { resources } from "../data/ecommerce-data";

export default function EcommerceResourcesSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Guides</div>
          </div>
          <h2 className="lt-h2">Read Our eCommerce & Performance Guides</h2>
        </div>

        <div
          className="lt-portfolio-grid"
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          }}
        >
          {resources.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="lt-why-card"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.5rem" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              <span
                style={{
                  display: "inline-block",
                  marginTop: "0.85rem",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "#6C4CFF",
                }}
              >
                Read guide →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
