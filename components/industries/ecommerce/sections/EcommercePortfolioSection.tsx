import Link from "next/link";
import { featuredProject, portfolioProjects } from "../data/ecommerce-data";

export default function EcommercePortfolioSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.75rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Portfolio</div>
          </div>
          <h2 className="lt-h2">Real Stores Built by DEVTYX</h2>
          <p className="lt-lead">Selected eCommerce work, linked to the full project pages.</p>
        </div>

        <Link
          href={featuredProject.href}
          className="lt-detail-split"
          style={{
            display: "grid",
            gridTemplateColumns: "1.35fr 0.65fr",
            gap: 0,
            alignItems: "stretch",
            borderRadius: "1.5rem",
            overflow: "hidden",
            border: "1px solid #E5E7EB",
            background: "#FFFFFF",
            boxShadow: "0 20px 50px rgba(108,76,255,0.1)",
            marginBottom: "1.5rem",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <div style={{ background: "#F4F6FB" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featuredProject.image}
              alt={featuredProject.alt}
              width={1600}
              height={900}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
          <div
            style={{
              padding: "2rem 1.75rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#6C4CFF",
                marginBottom: "0.75rem",
              }}
            >
              {featuredProject.label}
            </div>
            <h3 style={{ fontSize: "1.45rem", fontWeight: 800, color: "#111827", margin: "0 0 0.75rem", letterSpacing: "-0.02em" }}>
              {featuredProject.title}
            </h3>
            <p style={{ fontSize: "0.92rem", color: "#6B7280", lineHeight: 1.7, margin: "0 0 1.25rem" }}>
              {featuredProject.desc}
            </p>
            <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "#6C4CFF" }}>View project →</span>
          </div>
        </Link>

        <div
          className="lt-portfolio-grid"
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            marginBottom: "2.5rem",
          }}
        >
          {portfolioProjects.map((item) => {
            const cardStyle = {
              padding: 0,
              overflow: "hidden",
              textDecoration: "none",
              color: "inherit",
              display: "flex",
              flexDirection: "column",
            } as const;
            const card = (
              <>
              <div style={{ background: "#F4F6FB", height: "220px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: item.fit,
                    objectPosition: item.fit === "contain" ? "center" : "top",
                    display: "block",
                  }}
                />
              </div>
              <div style={{ padding: "1.35rem 1.4rem 1.5rem" }}>
                <div
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#6C4CFF",
                    marginBottom: "0.45rem",
                  }}
                >
                  {item.label}
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#111827", marginBottom: "0.45rem" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                <span
                  style={{
                    display: "inline-block",
                    marginTop: "0.9rem",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    color: "#6C4CFF",
                  }}
                >
                  {item.external ? "Visit store →" : "View project →"}
                </span>
              </div>
            </>
            );

            return item.external ? (
              <a
                key={item.title}
                href={item.href}
                className="lt-why-card"
                style={cardStyle}
                target="_blank"
                rel="noopener noreferrer"
              >
                {card}
              </a>
            ) : (
              <Link key={item.title} href={item.href} className="lt-why-card" style={cardStyle}>
                {card}
              </Link>
            );
          })}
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
