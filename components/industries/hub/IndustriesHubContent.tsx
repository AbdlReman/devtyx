import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { isOptimizableImageSrc } from "@/lib/image";
import {
  additionalSectors,
  coreIndustries,
  heroImages,
  industriesCta,
  industriesHero,
  industryBenefits,
} from "./data/industries-hub-data";
import IndustriesFaqSection from "./sections/IndustriesFaqSection";

function IndustryImage({
  src,
  alt,
  position,
  sizes,
}: {
  src: string;
  alt: string;
  position: string;
  sizes: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover"
      style={{ objectPosition: position }}
      unoptimized={!isOptimizableImageSrc(src)}
    />
  );
}

export default function IndustriesHubContent() {
  const titleStart = industriesHero.title.replace(industriesHero.titleAccent, "").trim();

  return (
    <div className="min-h-screen">
      <main>
        <section
          className="hero-purple-section"
          style={{
            textAlign: "left",
            paddingTop: "9rem",
            paddingBottom: "4.5rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="pointer-events-none" aria-hidden="true">
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse 70% 55% at 10% 30%, rgba(108,76,255,0.22) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 90% 15%, rgba(63,224,208,0.12) 0%, transparent 50%), radial-gradient(ellipse 45% 40% at 70% 85%, rgba(147,226,249,0.1) 0%, transparent 60%)",
              }}
            />
            <div className="hero-grid-bg" style={{ opacity: 0.32 }} />
            <div className="hero-bottom-fade" />
          </div>

          <div className="brelyx-container" style={{ position: "relative", zIndex: 2 }}>
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }]} />
            <div
              className="lt-split-heading"
              style={{
                display: "grid",
                gap: "2.25rem",
                gridTemplateColumns: "1.15fr 0.85fr",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  className="hero-p-badge"
                  style={{ margin: "0 0 1.35rem", fontSize: "0.72rem", padding: "0.35rem 0.9rem" }}
                >
                  ● {industriesHero.eyebrow}
                </div>
                <h1
                  className="hero-p-h1"
                  style={{
                    margin: "0 0 1rem",
                    maxWidth: "36rem",
                    fontSize: "clamp(1.7rem, 3.2vw, 2.7rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                    fontWeight: 800,
                  }}
                >
                  {titleStart} <span className="hero-p-h1-gradient">{industriesHero.titleAccent}</span>
                </h1>
                <p
                  className="hero-p-sub"
                  style={{
                    margin: "0 0 1.75rem",
                    maxWidth: "36rem",
                    fontSize: "0.98rem",
                    lineHeight: 1.7,
                  }}
                >
                  {industriesHero.subheadline}
                </p>
                <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
                  <Link href={industriesHero.primaryCta.href} className="hero-p-btn">
                    {industriesHero.primaryCta.label} →
                  </Link>
                  <Link href={industriesHero.secondaryCta.href} className="hero-p-ghost">
                    {industriesHero.secondaryCta.label}
                  </Link>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.75rem",
                }}
              >
                {heroImages.map((image) => (
                  <div
                    key={image.src}
                    style={{
                      position: "relative",
                      aspectRatio: "16/11",
                      borderRadius: "1rem",
                      overflow: "hidden",
                      border: "1px solid rgba(255,255,255,0.14)",
                      boxShadow: "0 16px 40px rgba(0,0,0,0.22)",
                      background: "#eef2fb",
                    }}
                  >
                    <IndustryImage
                      src={image.src}
                      alt={image.alt}
                      position={image.position}
                      sizes="(max-width: 767px) 45vw, 22vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="lt-section">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Core industries</div>
              </div>
              <h2 className="lt-h2">Specialized Digital Solutions by Industry</h2>
            </div>

            <div
              className="lt-portfolio-grid"
              style={{ display: "grid", gap: "1.75rem", gridTemplateColumns: "repeat(3, minmax(0,1fr))" }}
            >
              {coreIndustries.map((industry) => (
                <article key={industry.href} className="lt-card">
                  <Link href={industry.href} className="lt-card-img lt-card-img-wide" style={{ display: "block" }}>
                    <IndustryImage
                      src={industry.image}
                      alt={industry.imageAlt}
                      position={industry.imagePosition}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    />
                  </Link>
                  <div className="lt-card-body" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <h3 className="lt-card-title" style={{ fontSize: "1.05rem" }}>
                      <Link href={industry.href} style={{ color: "inherit", textDecoration: "none" }}>
                        {industry.title}
                      </Link>
                    </h3>
                    <p className="lt-card-excerpt" style={{ margin: 0 }}>
                      {industry.description}
                    </p>
                    <p style={{ margin: 0, fontSize: "0.8rem", lineHeight: 1.6, color: "#6B7280" }}>
                      <span style={{ fontWeight: 700, color: "#374151" }}>Featured work: </span>
                      {industry.featured.map((work, index) => (
                        <span key={work.href}>
                          {index > 0 && ", "}
                          <Link href={work.href} style={{ color: "#6C4CFF", fontWeight: 600, textDecoration: "none" }}>
                            {work.title}
                          </Link>
                        </span>
                      ))}
                    </p>
                    <Link href={industry.href} className="lt-card-read">
                      {industry.cta}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lt-section" style={{ paddingTop: 0 }}>
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Breadth</div>
              </div>
              <h2 className="lt-h2">More Sectors We Build For</h2>
            </div>

            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {additionalSectors.map((sector) => (
                <article key={sector.title} className="lt-why-card">
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", margin: "0 0 0.4rem" }}>
                    {sector.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.65, margin: "0 0 0.75rem" }}>
                    {sector.detail}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem 0.85rem" }}>
                    {sector.links.map((link) => (
                      <Link key={link.href} href={link.href} className="lt-card-read">
                        {link.label} →
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lt-section" style={{ paddingTop: 0 }}>
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">What you get</div>
              </div>
              <h2 className="lt-h2">Built for Performance, Search, and Real Business Growth</h2>
            </div>

            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
            >
              {industryBenefits.map((item) => (
                <article key={item.title} className="lt-why-card">
                  <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "#111827", margin: "0 0 0.5rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <IndustriesFaqSection />

        <div className="dark-cta-band">
          <div className="brelyx-container">
            <h2 className="dark-cta-h2">{industriesCta.title}</h2>
            <p
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: "0.97rem",
                lineHeight: 1.8,
                maxWidth: "560px",
                margin: "0 auto 2rem",
              }}
            >
              {industriesCta.body}
            </p>
            <Link href={industriesCta.button.href} className="dark-cta-btn">
              {industriesCta.button.label} →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
