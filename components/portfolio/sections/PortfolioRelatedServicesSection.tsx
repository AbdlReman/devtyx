import Link from "next/link";
import { specializedServices } from "@/lib/data/specialized-services";

export default function PortfolioRelatedServicesSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Related Services</div>
          </div>
          <h2 className="lt-h2">Need a similar product built?</h2>
          <p className="lt-lead">
            Browse specialized mobile and product offerings connected to the work in our portfolio.
          </p>
        </div>

        <div className="portfolio-related-services-grid">
          {specializedServices.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="lt-why-card portfolio-related-service-card"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "#111827",
                  marginBottom: "0.45rem",
                  lineHeight: 1.35,
                }}
              >
                {s.label}
              </div>
              <p
                style={{
                  fontSize: "0.82rem",
                  color: "#6B7280",
                  lineHeight: 1.65,
                  margin: "0 0 0.75rem",
                }}
              >
                {s.blurb}
              </p>
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#6C4CFF" }}>
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
