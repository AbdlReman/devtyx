import { crmLayers } from "../data/crm-software-development-data";

export default function CrmWhatIsSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Definition</div>
          </div>
          <h2 className="lt-h2" style={{ marginBottom: "1rem" }}>
            What Is CRM Software Development?
          </h2>
          <p className="lt-lead">
            CRM software development means designing and building a customer relationship management
            system around how leads arrive, how deals move, how customers are served and how
            information flows between teams — so the system matches the way you actually work.
          </p>
        </div>

        <div
          style={{
            borderRadius: "1.5rem",
            overflow: "hidden",
            border: "1px solid #E5E7EB",
            boxShadow: "0 20px 50px rgba(108,76,255,0.12)",
            marginBottom: "2.75rem",
            background: "#0B1220",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/crm/crm-software-development.jpg"
            alt="Custom CRM software development — pipelines, contacts and dashboards"
            width={1600}
            height={900}
            loading="eager"
            style={{ width: "100%", height: "auto", maxWidth: "100%", display: "block" }}
          />
        </div>

        <p className="lt-lead" style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2rem" }}>
          A custom CRM usually has four layers planned together:
        </p>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          }}
        >
          {crmLayers.map((item) => (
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
