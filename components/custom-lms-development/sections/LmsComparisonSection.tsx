import Link from "next/link";
import { comparisonRows } from "../data/custom-lms-development-data";

export default function LmsComparisonSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 3rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Compare</div>
          </div>
          <h2 className="lt-h2">Custom LMS vs Moodle vs Off-the-Shelf LMS</h2>
          <p className="lt-lead">
            A custom LMS is not always the right answer — and a good LMS development company says
            so. This comparison shows where each approach fits.
          </p>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "780px",
              background: "#fff",
              borderRadius: "1rem",
              overflow: "hidden",
              border: "1px solid #E5E7EB",
            }}
          >
            <thead>
              <tr style={{ background: "#F9FAFB", textAlign: "left" }}>
                {["", "Hosted SaaS LMS", "Moodle / open source", "Custom LMS"].map((h) => (
                  <th
                    key={h || "aspect"}
                    style={{
                      padding: "1rem 1.1rem",
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      color: h === "Custom LMS" ? "#6C4CFF" : "#6B7280",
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
              {comparisonRows.map((row) => (
                <tr key={row.aspect}>
                  <td
                    style={{
                      padding: "1rem 1.1rem",
                      fontSize: "0.86rem",
                      fontWeight: 700,
                      color: "#111827",
                      borderBottom: "1px solid #F3F4F6",
                      verticalAlign: "top",
                      width: "16%",
                    }}
                  >
                    {row.aspect}
                  </td>
                  {[row.saas, row.moodle, row.custom].map((cell, i) => (
                    <td
                      key={i}
                      style={{
                        padding: "1rem 1.1rem",
                        fontSize: "0.84rem",
                        color: i === 2 ? "#111827" : "#4B5563",
                        fontWeight: i === 2 ? 600 : 400,
                        lineHeight: 1.65,
                        borderBottom: "1px solid #F3F4F6",
                        verticalAlign: "top",
                        background: i === 2 ? "rgba(108,76,255,0.04)" : undefined,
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

        <p
          className="lt-lead"
          style={{ textAlign: "center", marginTop: "2rem", maxWidth: "680px", marginLeft: "auto", marginRight: "auto" }}
        >
          When the learning platform is your product — or your rules do not fit a template — custom
          LMS development repays the investment. See also our{" "}
          <Link href="/custom-web-development-services" style={{ color: "#6C4CFF", fontWeight: 600 }}>
            custom web development services
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
