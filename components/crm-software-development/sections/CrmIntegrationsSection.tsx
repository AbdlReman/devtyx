import { industries, integrations } from "../data/crm-software-development-data";

export default function CrmIntegrationsSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Integrations</div>
          </div>
          <h2 className="lt-h2">CRM Integrations</h2>
          <p className="lt-lead">
            A CRM is only as useful as the data flowing into it. These are the integrations we
            typically build.
          </p>
        </div>

        <div style={{ overflowX: "auto", marginBottom: "3.5rem" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "640px",
              background: "#fff",
              borderRadius: "1rem",
              overflow: "hidden",
              border: "1px solid #E5E7EB",
            }}
          >
            <thead>
              <tr style={{ background: "#F9FAFB", textAlign: "left" }}>
                {["Integration", "What it does", "Typical examples"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "1rem 1.15rem",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: "#6B7280",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      borderBottom: "1px solid #E5E7EB",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {integrations.map((row) => (
                <tr key={row.name}>
                  <td
                    style={{
                      padding: "1rem 1.15rem",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                      color: "#111827",
                      borderBottom: "1px solid #F3F4F6",
                      verticalAlign: "top",
                      width: "22%",
                    }}
                  >
                    {row.name}
                  </td>
                  <td
                    style={{
                      padding: "1rem 1.15rem",
                      fontSize: "0.86rem",
                      color: "#4B5563",
                      lineHeight: 1.65,
                      borderBottom: "1px solid #F3F4F6",
                      verticalAlign: "top",
                    }}
                  >
                    {row.what}
                  </td>
                  <td
                    style={{
                      padding: "1rem 1.15rem",
                      fontSize: "0.86rem",
                      color: "#4B5563",
                      lineHeight: 1.65,
                      borderBottom: "1px solid #F3F4F6",
                      verticalAlign: "top",
                    }}
                  >
                    {row.examples}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">Industries We Build CRM Systems For</h2>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          }}
        >
          {industries.map((item) => (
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
