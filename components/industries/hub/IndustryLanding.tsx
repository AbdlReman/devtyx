import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { isOptimizableImageSrc } from "@/lib/image";
import type { IndustryCard } from "./data/industries-hub-data";

export default function IndustryLanding({ industry }: { industry: IndustryCard }) {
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
                  "radial-gradient(ellipse 70% 55% at 10% 30%, rgba(108,76,255,0.22) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 90% 15%, rgba(63,224,208,0.12) 0%, transparent 50%)",
              }}
            />
            <div className="hero-grid-bg" style={{ opacity: 0.32 }} />
            <div className="hero-bottom-fade" />
          </div>

          <div className="brelyx-container" style={{ position: "relative", zIndex: 2 }}>
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Industries", path: "/industries" },
                { name: industry.title, path: industry.href },
              ]}
            />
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
                  ● {industry.title}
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
                  {industry.title}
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
                  {industry.description}
                </p>
                <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
                  <Link href="/contact" className="hero-p-btn">
                    Discuss Your Project →
                  </Link>
                  <Link href="/portfolio" className="hero-p-ghost">
                    Explore Our Portfolio
                  </Link>
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  aspectRatio: "16/11",
                  borderRadius: "1.25rem",
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.14)",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.28)",
                  background: "#eef2fb",
                }}
              >
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 40vw"
                  className="object-cover"
                  style={{ objectPosition: industry.imagePosition }}
                  unoptimized={!isOptimizableImageSrc(industry.image)}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="lt-section">
          <div className="brelyx-container">
            <div className="lt-kicker">Featured work</div>
            <h2 className="lt-h2">Projects in {industry.title}</h2>
            <div
              className="lt-why-grid"
              style={{
                display: "grid",
                gap: "1rem",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                marginTop: "1.5rem",
              }}
            >
              {industry.featured.map((work) => (
                <Link key={work.href} href={work.href} className="lt-why-card" style={{ textDecoration: "none" }}>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#111827", margin: "0 0 0.45rem" }}>
                    {work.title}
                  </h3>
                  <span className="lt-card-read">View project →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="dark-cta-band">
          <div className="brelyx-container">
            <h2 className="dark-cta-h2">Not Sure Where to Start?</h2>
            <p
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: "0.97rem",
                lineHeight: 1.8,
                maxWidth: "560px",
                margin: "0 auto 2rem",
              }}
            >
              Tell us about your industry and goals—we&apos;ll review your current site (or idea) and send back a
              clear, tailored plan.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/contact" className="dark-cta-btn">
                Get a Free Website Check →
              </Link>
              <Link href="/industries" className="hero-p-ghost">
                All Industries
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
