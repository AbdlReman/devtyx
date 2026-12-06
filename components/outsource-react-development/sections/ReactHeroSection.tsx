import Link from "next/link";
import QuickInquiryButton from "@/components/contact/QuickInquiryButton";
import { trustStats } from "../data/outsource-react-development-data";

const HERO_BG = "/images/services/web.jpg";

export default function ReactHeroSection() {
  return (
    <section
      className="hero-purple-section"
      style={{
        textAlign: "left",
        paddingTop: "10rem",
        paddingBottom: "5rem",
        position: "relative",
        overflow: "hidden",
        backgroundImage: `linear-gradient(105deg, rgba(8,6,28,0.78) 0%, rgba(15,10,45,0.58) 50%, rgba(8,6,28,0.4) 100%), url(${HERO_BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="brelyx-container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: "780px" }}>
          <div className="hero-p-badge" style={{ margin: "0 0 2rem" }}>
            ● Outsource React JS Development
          </div>
          <h1
            className="hero-p-h1"
            style={{ margin: "0 0 1.5rem", maxWidth: "none", fontSize: "clamp(1.65rem, 3.4vw, 2.85rem)" }}
          >
            Outsource React JS Development: Dedicated React Teams for Web Apps, Next.js and React
            Native
          </h1>
          <p className="hero-p-sub" style={{ margin: "0 0 1.25rem", maxWidth: "640px" }}>
            DEVTYX helps startups, growing companies and enterprises outsource React JS development
            to a team that designs, builds, launches and supports production React applications. Add
            React developers to your team, hand us a whole product, or start with a fixed-scope
            project. Either way, you keep the code, the roadmap and the final say.
          </p>
          <p className="hero-p-sub" style={{ margin: "0 0 2.25rem", maxWidth: "640px" }}>
            Whether you are comparing a React JS development company, planning React development
            outsourcing for a single project, or looking to hire offshore React developers to extend
            your team, you get clear terms and one accountable partner.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.25rem" }}>
            <QuickInquiryButton
              className="hero-p-btn"
              source="Outsource React JS Development"
              defaultMessage="I'd like a free discovery call about outsourcing React JS development. "
            >
              Book a Free Discovery Call →
            </QuickInquiryButton>
            <Link href="/portfolio" className="hero-p-ghost">
              See Our React Projects
            </Link>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              flexWrap: "wrap",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            {trustStats.map(({ num, label }, i) => (
              <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem" }}>
                <span>
                  <span style={{ color: "#93E2F9" }}>{num}</span> {label}
                </span>
                {i < trustStats.length - 1 && <span style={{ opacity: 0.4 }}>·</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
