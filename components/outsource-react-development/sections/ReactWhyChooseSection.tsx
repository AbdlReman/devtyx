import Link from "next/link";
import { whyChoose } from "../data/outsource-react-development-data";

export default function ReactWhyChooseSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Why DEVTYX</div>
          </div>
          <h2 className="lt-h2">Why Businesses Choose DEVTYX to Outsource React Development</h2>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            marginBottom: "2rem",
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
                {item.title === "You own your code" ? (
                  <>
                    Every line lives in a Git repository you own from day one, so another team can
                    pick up where we left off — under our{" "}
                    <Link href="/client-agreement" style={{ color: "#6C4CFF", fontWeight: 600 }}>
                      client agreement
                    </Link>
                    .
                  </>
                ) : (
                  item.desc
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
