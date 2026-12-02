import { coreFeatures, mvpItems, platformTypes } from "../data/crowdfunding-website-development-data";

export default function CrowdPlatformsFeaturesSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Platforms</div>
          </div>
          <h2 className="lt-h2">Crowdfunding Platforms We Build</h2>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            marginBottom: "3.5rem",
          }}
        >
          {platformTypes.map((item) => (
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

        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">Crowdfunding Platform Features</h2>
          <p className="lt-lead">The operational core every serious fundraising platform needs.</p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            marginBottom: "3.5rem",
          }}
        >
          {coreFeatures.map((item) => (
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

        <div className="lt-why-card" style={{ maxWidth: "820px", margin: "0 auto", padding: "2rem" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#111827", marginBottom: "0.75rem" }}>
            Build the MVP First
          </h3>
          <p style={{ fontSize: "0.9rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "1.25rem" }}>
            Most new platforms do better launching a focused first release than building every
            feature. A strong MVP usually includes:
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "0.55rem" }}>
            {mvpItems.map((item) => (
              <li
                key={item}
                style={{
                  fontSize: "0.88rem",
                  color: "#374151",
                  lineHeight: 1.65,
                  display: "flex",
                  gap: "0.5rem",
                }}
              >
                <span style={{ color: "#6C4CFF", fontWeight: 700 }}>✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
