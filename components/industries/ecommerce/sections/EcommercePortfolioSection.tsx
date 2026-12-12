import Link from "next/link";
import { portfolioProjects } from "../data/ecommerce-data";

export default function EcommercePortfolioSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Portfolio</div>
          </div>
          <h2 className="lt-h2">Real Stores Built by DEVTYX</h2>
          <p className="lt-lead">Selected eCommerce work, linked to the full project pages.</p>
        </div>

        <div
          className="lt-portfolio-grid"
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            marginBottom: "2.5rem",
          }}
        >
          {portfolioProjects.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="lt-why-card"
              style={{ padding: 0, overflow: "hidden", textDecoration: "none", color: "inherit" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.alt}
                width={800}
                height={500}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  objectPosition: "top",
                  display: "block",
                }}
              />
              <div style={{ padding: "1.25rem 1.35rem 1.5rem" }}>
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
                  View project →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link href="/portfolio" className="lt-btn">
            Browse Full Portfolio →
          </Link>
        </div>
      </div>
    </section>
  );
}
