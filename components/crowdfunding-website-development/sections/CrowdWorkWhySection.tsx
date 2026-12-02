import Link from "next/link";
import { audiences, buildChecklist, caseStudy, whyChoose } from "../data/crowdfunding-website-development-data";

export default function CrowdWorkWhySection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Case Study</div>
          </div>
          <h2 className="lt-h2">Related Work from DEVTYX</h2>
        </div>

        <div
          className="lt-why-card"
          style={{ maxWidth: "820px", margin: "0 auto 3.5rem", padding: 0, overflow: "hidden" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={caseStudy.image}
            alt={caseStudy.alt}
            width={1200}
            height={640}
            loading="lazy"
            style={{ width: "100%", height: "260px", objectFit: "cover", display: "block" }}
          />
          <div style={{ padding: "2rem" }}>
            <div
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "#6C4CFF",
                marginBottom: "0.75rem",
                textTransform: "uppercase",
              }}
            >
              {caseStudy.category}
            </div>
            <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#111827", marginBottom: "0.85rem" }}>
              {caseStudy.title}
            </h3>
            <p style={{ fontSize: "0.95rem", color: "#4B5563", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              {caseStudy.desc}
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href={caseStudy.href} className="lt-btn">
                View Node PropTech →
              </Link>
              <Link href="/reviews" className="lt-svc-link" style={{ alignSelf: "center" }}>
                Read client reviews →
              </Link>
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">Who We Build Crowdfunding Platforms For</h2>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            marginBottom: "3.5rem",
          }}
        >
          {audiences.map((item) => (
            <div key={item.title} className="lt-why-card">
              <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#111827", marginBottom: "0.5rem" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Why DEVTYX</div>
          </div>
          <h2 className="lt-h2">Empower Your Vision with Our Expertise</h2>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            marginBottom: "3.5rem",
          }}
        >
          {whyChoose.map((item) => (
            <div key={item.title} className="lt-why-card">
              <div style={{ display: "flex", gap: "0.65rem", marginBottom: "0.5rem" }}>
                <span style={{ color: "#6C4CFF", fontWeight: 700 }}>✓</span>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#111827", margin: 0 }}>
                  {item.title}
                </h3>
              </div>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">Custom Crowdfunding Platform or Template?</h2>
          <p className="lt-lead">A custom build is usually right if you answer yes to two or more:</p>
        </div>

        <div style={{ display: "grid", gap: "0.85rem", maxWidth: "820px", margin: "0 auto" }}>
          {buildChecklist.map((item, i) => (
            <div
              key={item}
              className="lt-why-card"
              style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}
            >
              <span
                style={{
                  flexShrink: 0,
                  width: "1.75rem",
                  height: "1.75rem",
                  borderRadius: "0.4rem",
                  border: "2px solid #6C4CFF",
                  color: "#6C4CFF",
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i + 1}
              </span>
              <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.65, margin: 0 }}>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
