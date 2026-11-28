import Link from "next/link";
import { offshoreChecks, workHighlights, workList } from "../data/custom-lms-development-data";

export default function LmsOffshoreWorkSection() {
  return (
    <section className="lt-section-alt">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Global Delivery</div>
          </div>
          <h2 className="lt-h2">LMS Companies in India, Pakistan and Worldwide</h2>
          <p className="lt-lead">
            If you are comparing LMS companies in India, LMS companies in Pakistan or any offshore
            team, the real question is not the country on the invoice — it is shipped platforms, a
            clear process and code you own.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "0.85rem",
            maxWidth: "820px",
            margin: "0 auto 3.5rem",
          }}
        >
          {offshoreChecks.map((item, i) => (
            <div
              key={item}
              className="lt-why-card"
              style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}
            >
              <span style={{ color: "#6C4CFF", fontWeight: 800, flexShrink: 0 }}>{i + 1}.</span>
              <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.65, margin: 0 }}>{item}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Portfolio</div>
          </div>
          <h2 className="lt-h2">Custom LMS and Learning Platform Work from DEVTYX</h2>
          <p className="lt-lead">
            Closest relevant work from our portfolio — plus the multi-user patterns every LMS needs.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            marginBottom: "2.5rem",
          }}
        >
          {workHighlights.map((item) => (
            <div key={item.title} className="lt-why-card" style={{ padding: 0, overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.alt}
                width={800}
                height={500}
                loading="lazy"
                style={{ width: "100%", height: "220px", objectFit: "cover", display: "block" }}
              />
              <div style={{ padding: "1.25rem 1.35rem 1.5rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.5rem" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <ul
          style={{
            maxWidth: "820px",
            margin: "0 auto 2rem",
            display: "grid",
            gap: "0.65rem",
            listStyle: "none",
            padding: 0,
          }}
        >
          {workList.map((item) => (
            <li
              key={item}
              style={{
                fontSize: "0.9rem",
                color: "#4B5563",
                lineHeight: 1.65,
                display: "flex",
                gap: "0.55rem",
              }}
            >
              <span style={{ color: "#6C4CFF", fontWeight: 700 }}>•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div style={{ textAlign: "center" }}>
          <Link href="/portfolio" className="lt-btn">
            Browse Full Portfolio →
          </Link>
        </div>
      </div>
    </section>
  );
}
