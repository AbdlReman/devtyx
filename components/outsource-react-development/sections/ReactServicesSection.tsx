import Link from "next/link";
import { reactServices } from "../data/outsource-react-development-data";

export default function ReactServicesSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 3rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Services</div>
          </div>
          <h2 className="lt-h2">Our React JS Development Services</h2>
          <p className="lt-lead">
            Web apps, SPAs, Next.js, React Native, migration, UI/UX, maintenance and staff
            augmentation — under one accountable partner.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          }}
        >
          {reactServices.map((svc) => (
            <div key={svc.title} className="lt-why-card">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.6rem" }}>
                {svc.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, marginBottom: svc.links.length ? "0.85rem" : 0 }}>
                {svc.desc}
              </p>
              {svc.links.length > 0 && (
                <p style={{ fontSize: "0.8rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                  {svc.links.map((link, i) => (
                    <span key={link.href}>
                      {i > 0 && " · "}
                      <Link href={link.href} style={{ color: "#6C4CFF", fontWeight: 600 }}>
                        {link.label}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
