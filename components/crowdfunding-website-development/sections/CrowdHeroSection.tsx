import Link from "next/link";
import QuickInquiryButton from "@/components/contact/QuickInquiryButton";
import { trustStats } from "../data/crowdfunding-website-development-data";

const HERO_BG = "/images/crowdfunding/professional-hero-image-1.jpg";

export default function CrowdHeroSection() {
  return (
    <section
      className="hero-purple-section"
      style={{
        textAlign: "left",
        paddingTop: "10rem",
        paddingBottom: "5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background image — low opacity */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.28,
          zIndex: 0,
        }}
      />
      {/* Dark overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(105deg, rgba(2,14,36,0.88) 0%, rgba(6,26,69,0.78) 45%, rgba(2,14,36,0.72) 100%)",
          zIndex: 1,
        }}
      />

      <div className="brelyx-container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: "760px" }}>
          <div className="hero-p-badge" style={{ margin: "0 0 2rem" }}>
            ● Crowdfunding Website Experts
          </div>
          <h1
            className="hero-p-h1"
            style={{ margin: "0 0 1rem", maxWidth: "none", fontSize: "clamp(1.7rem, 3.5vw, 2.9rem)" }}
          >
            Crowdfunding Website Development: Custom Platforms for Donations, Rewards and Investment
          </h1>
          <p
            style={{
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "rgba(255,255,255,0.85)",
              marginBottom: "1.25rem",
            }}
          >
            Crowdfunding Websites &amp; Platforms
          </p>
          <p className="hero-p-sub" style={{ margin: "0 0 2.25rem", maxWidth: "620px" }}>
            DEVTYX builds reward, equity and donation crowdfunding websites — campaign tools,
            secure payments, creator and backer accounts and the reporting your finance team needs —
            with a senior-led team that stays after launch.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.25rem" }}>
            <QuickInquiryButton
              className="hero-p-btn"
              source="Crowdfunding Website Development"
              defaultMessage="I'd like a free consultation about crowdfunding website development. "
            >
              Book a Free Consultation →
            </QuickInquiryButton>
            <Link href="/portfolio" className="hero-p-ghost">
              View Portfolio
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
