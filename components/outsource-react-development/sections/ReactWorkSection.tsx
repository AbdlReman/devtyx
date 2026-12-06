import Link from "next/link";
import { moreProjects, portfolioProjects, testimonials } from "../data/outsource-react-development-data";

export default function ReactWorkSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Portfolio</div>
          </div>
          <h2 className="lt-h2">React and Next.js Work from DEVTYX</h2>
          <p className="lt-lead">
            Real projects from our portfolio, with the technology listed on each project page.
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
          {portfolioProjects.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="lt-why-card"
              style={{ padding: 0, overflow: "hidden", textDecoration: "none", color: "inherit" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.alt}
                width={800}
                height={500}
                loading="lazy"
                style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
              />
              <div style={{ padding: "1.25rem 1.35rem 1.5rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.5rem" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "0.75rem" }}>
                  {item.desc}
                </p>
                <p style={{ fontSize: "0.78rem", color: "#9CA3AF", lineHeight: 1.55, margin: 0 }}>
                  {item.stack}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <ul
          style={{
            maxWidth: "860px",
            margin: "0 auto 2rem",
            display: "grid",
            gap: "0.75rem",
            listStyle: "none",
            padding: 0,
          }}
        >
          {moreProjects.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                style={{
                  fontSize: "0.9rem",
                  color: "#4B5563",
                  lineHeight: 1.65,
                  display: "flex",
                  gap: "0.55rem",
                  textDecoration: "none",
                }}
              >
                <span style={{ color: "#6C4CFF", fontWeight: 700 }}>•</span>
                <span>
                  <strong style={{ color: "#111827" }}>{item.title}</strong> — {item.desc}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <Link href="/portfolio" className="lt-btn">
            Browse Full Portfolio →
          </Link>
        </div>

        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Reviews</div>
          </div>
          <h2 className="lt-h2">What Our Clients Say</h2>
          <p className="lt-lead">
            Verbatim reviews from our{" "}
            <Link href="/reviews" style={{ color: "#6C4CFF", fontWeight: 600 }}>
              client reviews page
            </Link>
            , where you can also find our Google, Clutch, GoodFirms and TechBehemoths profiles.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "1.25rem",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          }}
        >
          {testimonials.map((item) => (
            <div key={item.author} className="lt-why-card">
              <div style={{ color: "#6C4CFF", fontWeight: 700, fontSize: "0.8rem", marginBottom: "0.85rem" }}>
                {item.rating}
              </div>
              <p
                style={{
                  fontSize: "0.92rem",
                  color: "#374151",
                  lineHeight: 1.75,
                  marginBottom: "1.1rem",
                  fontStyle: "italic",
                }}
              >
                &ldquo;{item.quote}&rdquo;
              </p>
              <p style={{ fontSize: "0.86rem", fontWeight: 700, color: "#111827", margin: 0 }}>
                {item.author}
              </p>
              {"note" in item && item.note ? (
                <p style={{ fontSize: "0.78rem", color: "#9CA3AF", margin: "0.35rem 0 0" }}>
                  {item.note}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
