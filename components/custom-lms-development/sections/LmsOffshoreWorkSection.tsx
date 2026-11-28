import Link from "next/link";
import { caseStudy, offshoreChecks } from "../data/custom-lms-development-data";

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
            <div className="lt-kicker">Case Study</div>
          </div>
          <h2 className="lt-h2">Custom LMS and Learning Platform Work from DEVTYX</h2>
        </div>

        <div
          className="lt-why-card"
          style={{ maxWidth: "820px", margin: "0 auto", padding: 0, overflow: "hidden" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={caseStudy.image}
            alt={caseStudy.alt}
            width={1200}
            height={640}
            loading="lazy"
            style={{ width: "100%", height: "260px", objectFit: "cover", display: "block" }}
          />
          <div style={{ padding: "2rem" }}>
            <div
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "#6C4CFF",
                marginBottom: "0.75rem",
                textTransform: "uppercase",
              }}
            >
              {caseStudy.category}
            </div>
            <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#111827", marginBottom: "0.85rem" }}>
              {caseStudy.title}
            </h3>
            <p style={{ fontSize: "0.95rem", color: "#4B5563", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              {caseStudy.desc}
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href={caseStudy.href} className="lt-btn">
                View BR Collins →
              </Link>
              <Link href="/reviews" className="lt-svc-link" style={{ alignSelf: "center" }}>
                Read client reviews →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
