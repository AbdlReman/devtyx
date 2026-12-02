import Link from "next/link";
import { costDrivers, processSteps, techStack } from "../data/crowdfunding-website-development-data";

export default function CrowdTechProcessSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Stack & Process</div>
          </div>
          <h2 className="lt-h2">Technology for Crowdfunding Platforms</h2>
          <p className="lt-lead">We choose technology for your goals, not fashion.</p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            marginBottom: "3.5rem",
          }}
        >
          {techStack.map((row) => (
            <div key={row.label} className="lt-why-card">
              <div
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#6C4CFF",
                  marginBottom: "0.55rem",
                }}
              >
                {row.label}
              </div>
              <p style={{ fontSize: "0.88rem", color: "#374151", lineHeight: 1.6, margin: 0 }}>
                {row.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">Our Crowdfunding Website Development Process</h2>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            marginBottom: "3.5rem",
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
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2rem" }}>
          <h2 className="lt-h2">Pricing and Timelines</h2>
          <p className="lt-lead">
            We scope each project and give a written, itemised estimate after discovery. Main cost
            drivers:
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "0.75rem",
            maxWidth: "720px",
            margin: "0 auto",
          }}
        >
          {costDrivers.map((item) => (
            <div
              key={item}
              className="lt-why-card"
              style={{ display: "flex", gap: "0.65rem", alignItems: "flex-start", padding: "1rem 1.25rem" }}
            >
              <span style={{ color: "#6C4CFF", fontWeight: 700 }}>•</span>
              <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.65, margin: 0 }}>{item}</p>
            </div>
          ))}
        </div>

        <p style={{ textAlign: "center", marginTop: "1.75rem", fontSize: "0.9rem", color: "#6B7280" }}>
          For budgeting depth, see our{" "}
          <Link href="/blog/crowdfunding-website-development" style={{ color: "#6C4CFF", fontWeight: 600 }}>
            crowdfunding guide
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
