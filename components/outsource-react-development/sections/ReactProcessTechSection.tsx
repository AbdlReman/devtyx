import { processSteps, techStack } from "../data/outsource-react-development-data";

export default function ReactProcessTechSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Process</div>
          </div>
          <h2 className="lt-h2">Our React Outsourcing Process</h2>
          <p className="lt-lead">
            From discovery call to handover — clear steps, written terms and visible progress.
          </p>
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

        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Stack</div>
          </div>
          <h2 className="lt-h2">Technology We Use for React Development</h2>
          <p className="lt-lead">
            We choose technology for your product, team and budget. The tools below appear across
            our live service pages and portfolio projects.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            marginBottom: "2rem",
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

        <p className="lt-lead" style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto" }}>
          Server-side rendering with Next.js gives search-friendly pages and fast first loads, while
          the same React components can power the logged-in parts of the application.
        </p>
      </div>
    </section>
  );
}
