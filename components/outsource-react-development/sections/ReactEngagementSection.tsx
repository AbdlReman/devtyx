import Link from "next/link";
import { engagementModels } from "../data/outsource-react-development-data";

export default function ReactEngagementSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 3rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Engagement Models</div>
          </div>
          <h2 className="lt-h2">React Outsourcing Engagement Models</h2>
          <p className="lt-lead">
            Choose the model that matches how much of the product you want to own day to day.
          </p>
        </div>

        <div style={{ overflowX: "auto", marginBottom: "2rem" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "860px",
              background: "#fff",
              borderRadius: "1rem",
              overflow: "hidden",
              border: "1px solid #E5E7EB",
            }}
          >
            <thead>
              <tr style={{ background: "#F9FAFB", textAlign: "left" }}>
                {["", "Dedicated team", "Staff augmentation", "Fixed scope"].map((h) => (
                  <th
                    key={h || "row"}
                    style={{
                      padding: "1rem 1.1rem",
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      color: h ? "#6C4CFF" : "#6B7280",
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
              {(
                [
                  ["How it works", "how"],
                  ["Best for", "bestFor"],
                  ["Who manages the work", "manages"],
                  ["How you pay", "pay"],
                  ["Main trade-off", "tradeoff"],
                ] as const
              ).map(([label, key]) => (
                <tr key={label}>
                  <td
                    style={{
                      padding: "1rem 1.1rem",
                      fontSize: "0.86rem",
                      fontWeight: 700,
                      color: "#111827",
                      borderBottom: "1px solid #F3F4F6",
                      verticalAlign: "top",
                      width: "18%",
                    }}
                  >
                    {label}
                  </td>
                  {engagementModels.map((model) => (
                    <td
                      key={`${label}-${model.model}`}
                      style={{
                        padding: "1rem 1.1rem",
                        fontSize: "0.84rem",
                        color: "#4B5563",
                        lineHeight: 1.65,
                        borderBottom: "1px solid #F3F4F6",
                        verticalAlign: "top",
                      }}
                    >
                      {model[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="lt-lead" style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto" }}>
          Many clients start with a fixed-scope MVP and move to a dedicated team once the roadmap
          grows. If you are weighing outsourcing against building a long-term engineering
          relationship, read our guide to{" "}
          <Link
            href="/blog/software-development-partnership-models"
            style={{ color: "#6C4CFF", fontWeight: 600 }}
          >
            software development partnership models
          </Link>{" "}
          and our{" "}
          <Link href="/software-development-partner" style={{ color: "#6C4CFF", fontWeight: 600 }}>
            software development partner
          </Link>{" "}
          model, including the{" "}
          <Link
            href="/blog/long-term-software-development-partner-benefits-and-cost"
            style={{ color: "#6C4CFF", fontWeight: 600 }}
          >
            benefits and cost of a long-term partner
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
