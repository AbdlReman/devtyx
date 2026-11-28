import Link from "next/link";
import { lmsFeatures, lmsServices } from "../data/custom-lms-development-data";

export default function LmsServicesFeaturesSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 3rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Services</div>
          </div>
          <h2 className="lt-h2">Our Custom LMS Development Services</h2>
          <p className="lt-lead">
            Platform builds, integrations, migration, mobile apps and long-term support — one
            senior-led team.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            marginBottom: "3.5rem",
          }}
        >
          {lmsServices.map((svc) => (
            <Link
              key={svc.title}
              href={svc.href}
              className="lt-why-card"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.6rem" }}>
                {svc.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "0.85rem" }}>
                {svc.desc}
              </p>
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#6C4CFF" }}>Explore →</span>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">Custom LMS Features We Build</h2>
          <p className="lt-lead">
            Building blocks we combine — scoped to your first release and extended in later phases.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          }}
        >
          {lmsFeatures.map((item) => (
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
      </div>
    </section>
  );
}
