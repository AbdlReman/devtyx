import Link from "next/link";
import { costTiers, processSteps, techStack } from "../data/custom-lms-development-data";

export default function LmsPricingProcessSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Stack & Cost</div>
          </div>
          <h2 className="lt-h2">Technology We Use for Custom LMS Software Development</h2>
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

        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">Custom LMS Development Cost and Pricing</h2>
          <p className="lt-lead">
            Planning estimates — not a quote. Final figures depend on scope, integrations and
            compliance needs.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            marginBottom: "2rem",
          }}
        >
          {costTiers.map((tier) => (
            <div key={tier.name} className="lt-why-card" style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#6C4CFF", marginBottom: "0.4rem" }}>
                {tier.name}
              </div>
              <div style={{ fontSize: "1.55rem", fontWeight: 800, color: "#111827", marginBottom: "0.25rem" }}>
                {tier.price}
              </div>
              <div style={{ fontSize: "0.82rem", color: "#9CA3AF", marginBottom: "1rem" }}>
                Typical timeline: {tier.timeline}
              </div>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0, flex: 1 }}>
                {tier.covers}
              </p>
            </div>
          ))}
        </div>

        <p style={{ textAlign: "center", fontSize: "0.9rem", color: "#6B7280", marginBottom: "3.5rem" }}>
          Small course sites can start from our{" "}
          <Link href="/custom-web-development-services" style={{ color: "#6C4CFF", fontWeight: 600 }}>
            web packages
          </Link>
          . A full custom LMS is quoted after discovery.
        </p>

        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Process</div>
          </div>
          <h2 className="lt-h2">Our Custom LMS Development Process</h2>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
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
      </div>
    </section>
  );
}
