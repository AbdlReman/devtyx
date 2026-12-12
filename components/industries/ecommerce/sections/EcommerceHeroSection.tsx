import Link from "next/link";
import { pageSpeedScores, trustStats } from "../data/ecommerce-data";

const proofPoints = ["Shopify & Shopify Plus", "Custom Next.js stores", "Migrations", "B2B & marketplaces"];

export default function EcommerceHeroSection() {
  return (
    <section
      className="hero-purple-section"
      style={{
        textAlign: "left",
        paddingTop: "9rem",
        paddingBottom: "4.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="pointer-events-none" aria-hidden="true">
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 55% at 10% 30%, rgba(108,76,255,0.22) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 90% 15%, rgba(63,224,208,0.12) 0%, transparent 50%), radial-gradient(ellipse 45% 40% at 70% 85%, rgba(147,226,249,0.1) 0%, transparent 60%)",
          }}
        />
        <div className="hero-grid-bg" style={{ opacity: 0.32 }} />
        <div className="hero-bottom-fade" />
      </div>

      <div className="brelyx-container" style={{ position: "relative", zIndex: 2 }}>
        <div
          className="lt-split-heading"
          style={{
            display: "grid",
            gap: "2.25rem",
            gridTemplateColumns: "1.15fr 0.85fr",
            alignItems: "center",
          }}
        >
          <div>
            <div
              className="hero-p-badge"
              style={{ margin: "0 0 1.35rem", fontSize: "0.72rem", padding: "0.35rem 0.9rem" }}
            >
              ● eCommerce Website Development
            </div>

            <h1
              className="hero-p-h1"
              style={{
                margin: "0 0 1rem",
                maxWidth: "36rem",
                fontSize: "clamp(1.7rem, 3.2vw, 2.7rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
                fontWeight: 800,
              }}
            >
              eCommerce Website Development{" "}
              <span className="hero-p-h1-gradient">Built to Convert</span>
            </h1>

            <p
              className="hero-p-sub"
              style={{
                margin: "0 0 1.5rem",
                maxWidth: "34rem",
                fontSize: "0.98rem",
                lineHeight: 1.7,
              }}
            >
              From high-converting Shopify stores to custom eCommerce platforms, DEVTYX builds fast,
              SEO-ready online stores designed to turn mobile and desktop visitors into repeat buyers.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginBottom: "1.75rem",
              }}
            >
              {proofPoints.map((point) => (
                <span
                  key={point}
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.78)",
                    padding: "0.35rem 0.75rem",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.14)",
                    background: "rgba(255,255,255,0.05)",
                  }}
                >
                  {point}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginBottom: "1.75rem" }}>
              <Link href="/contact" className="hero-p-btn">
                Get a Free Store Audit →
              </Link>
              <Link href="/portfolio" className="hero-p-ghost">
                View Our eCommerce Work
              </Link>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.65rem",
                flexWrap: "wrap",
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.65)",
              }}
            >
              {trustStats.map(({ num, label }, i) => (
                <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
                  <span>
                    <span style={{ color: "#93E2F9" }}>{num}</span> {label}
                  </span>
                  {i < trustStats.length - 1 && <span style={{ opacity: 0.4 }}>·</span>}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              borderRadius: "1.5rem",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(10px)",
              padding: "1.5rem",
            }}
          >
            <p
              style={{
                margin: "0 0 0.35rem",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#93E2F9",
              }}
            >
              Mobile PageSpeed
            </p>
            <p style={{ margin: "0 0 1.25rem", fontSize: "0.9rem", color: "rgba(255,255,255,0.72)", lineHeight: 1.6 }}>
              Measured on devtyx.com — the same speed and SEO standard we build stores to.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
              }}
            >
              {pageSpeedScores.map((item) => (
                <div
                  key={item.label}
                  style={{
                    borderRadius: "1rem",
                    background: "rgba(8,6,28,0.45)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "1rem 0.9rem",
                  }}
                >
                  <div style={{ fontSize: "1.55rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em" }}>
                    {item.score}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.62)", marginTop: "0.2rem" }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
