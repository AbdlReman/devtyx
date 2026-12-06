import Link from "next/link";
import { choosePartnerQuestions } from "../data/outsource-react-development-data";

export default function ReactChooseSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Vetting</div>
          </div>
          <h2 className="lt-h2">How to Choose a React Outsourcing Partner</h2>
          <p className="lt-lead">Ask every company you shortlist these questions:</p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            marginBottom: "2.5rem",
          }}
        >
          {choosePartnerQuestions.map((item, i) => (
            <div key={item.title} className="lt-why-card">
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  color: "#6C4CFF",
                  marginBottom: "0.55rem",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#111827", marginBottom: "0.5rem" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="lt-lead" style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto" }}>
          Red flags: a fixed price quoted before any discovery, no live portfolio, no named team,
          unclear IP terms, and hours but no deliverables. Our guides to{" "}
          <Link
            href="/blog/how-to-choose-a-software-development-partner"
            style={{ color: "#6C4CFF", fontWeight: 600 }}
          >
            how to choose a software development partner
          </Link>{" "}
          and{" "}
          <Link
            href="/blog/software-development-partner-vs-vendor"
            style={{ color: "#6C4CFF", fontWeight: 600 }}
          >
            software development partner vs vendor
          </Link>{" "}
          cover this in more depth.
        </p>
      </div>
    </section>
  );
}
