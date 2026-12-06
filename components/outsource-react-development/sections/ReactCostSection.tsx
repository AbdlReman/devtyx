import Link from "next/link";
import { costDrivers, regionalRates } from "../data/outsource-react-development-data";

export default function ReactCostSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Cost</div>
          </div>
          <h2 className="lt-h2">Outsourcing Cost for React Development: What Drives the Price</h2>
          <p className="lt-lead">
            DEVTYX quotes React projects after a free discovery call, with an itemised estimate you
            can compare. We do not publish a one-size-fits-all price because the cost of React
            development depends on a few clear factors:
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
          {costDrivers.map((item) => (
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

        <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 2.5rem" }}>
          <h2 className="lt-h2">Outsourcing Cost for React Development by Region</h2>
          <p className="lt-lead">
            Hourly rates vary widely by region and by source. The table shows published ranges only,
            so you can see where the market sits before you request quotes. These are third-party
            figures, not DEVTYX prices.
          </p>
        </div>

        <div style={{ overflowX: "auto", marginBottom: "1.5rem" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "920px",
              background: "#fff",
              borderRadius: "1rem",
              overflow: "hidden",
              border: "1px solid #E5E7EB",
            }}
          >
            <thead>
              <tr style={{ background: "#F9FAFB", textAlign: "left" }}>
                {[
                  "Region",
                  "Agency or contractor (Three Circle, 2026)",
                  "Senior developer (JumpGrowth, 2026)",
                  "Typical Upwork React freelancer (Axtra, Oct 2026)",
                  "Hours shared with a 9–5 US Eastern day (Axtra)",
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "1rem 1rem",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      color: "#6B7280",
                      letterSpacing: "0.03em",
                      textTransform: "uppercase",
                      borderBottom: "1px solid #E5E7EB",
                      verticalAlign: "bottom",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {regionalRates.map((row) => (
                <tr key={row.region}>
                  <td
                    style={{
                      padding: "1rem",
                      fontSize: "0.86rem",
                      fontWeight: 700,
                      color: "#111827",
                      borderBottom: "1px solid #F3F4F6",
                      verticalAlign: "top",
                    }}
                  >
                    {row.region}
                  </td>
                  {[row.agency, row.senior, row.upwork, row.overlap].map((cell, i) => (
                    <td
                      key={i}
                      style={{
                        padding: "1rem",
                        fontSize: "0.84rem",
                        color: "#4B5563",
                        lineHeight: 1.6,
                        borderBottom: "1px solid #F3F4F6",
                        verticalAlign: "top",
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "1.25rem" }}>
          Axtra also reports that most agencies listed on Clutch for Pakistan, India, Ukraine and
          Latin America state hourly bands of $25 to $49, while US agencies state $100 to $149.
          Sources:{" "}
          <a href="https://threecircle.io" target="_blank" rel="noopener noreferrer" style={{ color: "#6C4CFF" }}>
            Three Circle
          </a>
          ,{" "}
          <a href="https://jumpgrowth.com" target="_blank" rel="noopener noreferrer" style={{ color: "#6C4CFF" }}>
            JumpGrowth
          </a>
          ,{" "}
          <a href="https://axtrastudios.com" target="_blank" rel="noopener noreferrer" style={{ color: "#6C4CFF" }}>
            Axtra Studios
          </a>
          .
        </p>

        <div
          className="lt-why-card"
          style={{ maxWidth: "820px", margin: "0 auto 1.5rem", background: "#F9FAFB" }}
        >
          <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.85rem" }}>
            How to read this table
          </h3>
          <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "0.65rem" }}>
            <li style={{ fontSize: "0.88rem", color: "#4B5563", lineHeight: 1.7 }}>
              Ranges overlap and sources disagree, because they measure different things: agency
              quotes, senior-only rates and freelancer marketplace profiles.
            </li>
            <li style={{ fontSize: "0.88rem", color: "#4B5563", lineHeight: 1.7 }}>
              The lowest hourly rate is rarely the lowest total cost. A cheaper developer who needs
              constant supervision or rewrites work can cost more than a senior developer at a
              higher rate.
            </li>
            <li style={{ fontSize: "0.88rem", color: "#4B5563", lineHeight: 1.7 }}>
              Time-zone overlap affects how quickly questions get answered. Plan overlap hours, a
              weekly demo and a shared board before you sign.
            </li>
            <li style={{ fontSize: "0.88rem", color: "#4B5563", lineHeight: 1.7 }}>
              Ask every vendor what is excluded: design, QA, hosting, licences and post-launch
              support.
            </li>
          </ul>
        </div>

        <p className="lt-lead" style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto" }}>
          For a deeper look at models and risks, read our guide to{" "}
          <Link href="/blog/outsource-react-development" style={{ color: "#6C4CFF", fontWeight: 600 }}>
            outsourcing React development
          </Link>
          . DEVTYX pricing is quoted after a free discovery call.
        </p>
      </div>
    </section>
  );
}
