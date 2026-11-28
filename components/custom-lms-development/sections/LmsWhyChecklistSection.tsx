import Link from "next/link";
import { buildChecklist, chooseQuestions, whyChoose } from "../data/custom-lms-development-data";

export default function LmsWhyChecklistSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Why DEVTYX</div>
          </div>
          <h2 className="lt-h2">Why Businesses Choose DEVTYX for Custom LMS Development</h2>
          <p className="lt-lead">
            Prefer a long-term model? See our{" "}
            <Link href="/software-development-partner" style={{ color: "#6C4CFF", fontWeight: 600 }}>
              software development partner
            </Link>{" "}
            page.
          </p>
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
          <h2 className="lt-h2">Should You Build a Custom LMS?</h2>
          <p className="lt-lead">Three or more &ldquo;yes&rdquo; answers usually point to a custom build.</p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "0.85rem",
            maxWidth: "820px",
            margin: "0 auto 3.5rem",
          }}
        >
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

        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">How to Choose Among Custom LMS Development Companies</h2>
        </div>

        <div style={{ display: "grid", gap: "1rem", maxWidth: "820px", margin: "0 auto" }}>
          {chooseQuestions.map((item, i) => (
            <div key={item.q} className="lt-why-card" style={{ display: "flex", gap: "1rem" }}>
              <span
                style={{
                  flexShrink: 0,
                  width: "2rem",
                  height: "2rem",
                  borderRadius: "999px",
                  background: "rgba(108,76,255,0.1)",
                  color: "#6C4CFF",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i + 1}
              </span>
              <div>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#111827", marginBottom: "0.35rem" }}>
                  {item.q}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
