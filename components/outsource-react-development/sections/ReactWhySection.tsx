import Link from "next/link";
import { whyOutsource } from "../data/outsource-react-development-data";

export default function ReactWhySection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 1.5rem" }}>
          <p className="lt-lead" style={{ marginBottom: "2rem" }}>
            Looking for the full buyer&apos;s guide first? Read our in-depth article,{" "}
            <Link
              href="/blog/outsource-react-development"
              style={{ color: "#6C4CFF", fontWeight: 600 }}
            >
              Outsource React Development: Costs, Models and Partner Guide
            </Link>
            .
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Why Outsource</div>
          </div>
          <h2 className="lt-h2">Why Outsource React JS Development?</h2>
          <p className="lt-lead">
            React is one of the most widely used front-end libraries, which means strong React
            engineers are in demand and slow to hire. Companies outsource React development for six
            practical reasons:
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            marginBottom: "2.5rem",
          }}
        >
          {whyOutsource.map((item) => (
            <div key={item.title} className="lt-why-card">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.55rem" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <p
          className="lt-lead"
          style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto" }}
        >
          When outsourcing is a poor fit: if the work is a few days of tweaks, if nobody on your side
          can make product decisions each week, or if your product is so entangled with internal
          systems that it cannot be specified. In those cases, hire in-house or start with a short
          consultation. Our{" "}
          <Link href="/mobile-app-consultation" style={{ color: "#6C4CFF", fontWeight: 600 }}>
            mobile app consultation
          </Link>{" "}
          and discovery workshops help you decide before you spend on a build.
        </p>
      </div>
    </section>
  );
}
