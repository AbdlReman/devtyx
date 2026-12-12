import Link from "next/link";
import { trustStats } from "../data/custom-web-development-data";
import WebHeroQuoteForm from "./WebHeroQuoteForm";

export default function WebHeroSection() {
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
            gridTemplateColumns: "1.1fr 0.9fr",
            alignItems: "start",
          }}
        >
          <div>
            <div
              className="hero-p-badge"
              style={{ margin: "0 0 1.35rem", fontSize: "0.72rem", padding: "0.35rem 0.9rem" }}
            >
              ● Custom Web Development Services
            </div>
            <h1
              className="hero-p-h1"
              style={{
                margin: "0 0 1rem",
                maxWidth: "36rem",
                fontSize: "clamp(1.65rem, 3.2vw, 2.65rem)",
                lineHeight: 1.18,
                letterSpacing: "-0.03em",
                fontWeight: 800,
              }}
            >
              Custom Web Development Services: Websites and Web Apps Built to Fit Your Business
            </h1>
            <p
              className="hero-p-sub"
              style={{
                margin: "0 0 1.5rem",
                maxWidth: "34rem",
                fontSize: "0.95rem",
                lineHeight: 1.7,
              }}
            >
              DEVTYX designs, engineers, launches and supports custom websites, web applications,
              customer portals and SaaS platforms — built around your workflows, customers and growth
              plans, not the limits of a plugin.
            </p>
            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginBottom: "1.75rem" }}>
              <a href="#web-hero-quote" className="hero-p-btn" style={{ textDecoration: "none" }}>
                Get a Free Project Quote →
              </a>
              <Link href="/portfolio" className="hero-p-ghost">
                See Our Web Projects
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

          <div id="web-hero-quote" style={{ position: "relative", scrollMarginTop: "6rem" }}>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "-10% -6%",
                background: "radial-gradient(circle at 50% 40%, rgba(108,76,255,0.28) 0%, transparent 65%)",
                filter: "blur(10px)",
                pointerEvents: "none",
              }}
            />
            <div style={{ position: "relative" }}>
              <WebHeroQuoteForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
