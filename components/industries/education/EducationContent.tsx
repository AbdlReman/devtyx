import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { isOptimizableImageSrc } from "@/lib/image";
import { BUSINESS_EMAIL, BUSINESS_PHONE, BUSINESS_PHONE_E164 } from "@/lib/seo";
import {
  audiences,
  brCollinsImage,
  features,
  portfolioProjects,
  processSteps,
  resources,
  trustStats,
} from "./data/education-data";
import EducationFaqSection from "./sections/EducationFaqSection";

const proofPoints = ["Schools & academies", "Custom LMS", "Course portals", "Enrollment"];

export default function EducationContent() {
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
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Industries", path: "/industries" },
                { name: "Education", path: "/industries/education" },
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
                  ● Education & eLearning
                </div>
                <h1
                  className="hero-p-h1"
                  style={{
                    margin: "0 0 1rem",
                    maxWidth: "38rem",
                    fontSize: "clamp(1.7rem, 3.2vw, 2.7rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                    fontWeight: 800,
                  }}
                >
                  Website, LMS & Portal Development for{" "}
                  <span className="hero-p-h1-gradient">Education & eLearning</span>
                </h1>
                <p
                  className="hero-p-sub"
                  style={{
                    margin: "0 0 1.5rem",
                    maxWidth: "36rem",
                    fontSize: "0.98rem",
                    lineHeight: 1.7,
                  }}
                >
                  Students, parents, and corporate learners evaluate your programs online before
                  applying or enrolling. DEVTYX builds fast, accessible education websites, custom
                  learning management systems (LMS), and course portals designed to rank in search and
                  turn prospective learners into enrolled students.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }}>
                  {proofPoints.map((point) => (
                    <span
                      key={point}
                      style={{
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.78)",
                        padding: "0.35rem 0.75rem",
                        borderRadius: "999px",
                        border: "1px solid rgba(255,255,255,0.14)",
                        background: "rgba(255,255,255,0.05)",
                      }}
                    >
                      {point}
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginBottom: "1.75rem" }}>
                  <Link href="/contact" className="hero-p-btn">
                    Get a Free Website Audit →
                  </Link>
                  <Link href="/portfolio/br-collins" className="hero-p-ghost">
                    View Our Education Work
                  </Link>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.65rem",
                    flexWrap: "wrap",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.65)",
                  }}
                >
                  {trustStats.map(({ num, label }, i) => (
                    <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
                      <span>
                        <span style={{ color: "#93E2F9" }}>{num}</span> {label}
                      </span>
                      {i < trustStats.length - 1 && <span style={{ opacity: 0.4 }}>·</span>}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  aspectRatio: "16/11",
                  borderRadius: "1.35rem",
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.14)",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.28)",
                  background: "#eef2fb",
                }}
              >
                <Image
                  src={brCollinsImage}
                  alt="BR Collins online course store"
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 40vw"
                  className="object-cover"
                  style={{ objectPosition: "top" }}
                  unoptimized={!isOptimizableImageSrc(brCollinsImage)}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="lt-section">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Who we build for</div>
              </div>
              <h2 className="lt-h2">Digital Solutions Across Education & Training</h2>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {audiences.map((item) => (
                <article key={item.title} className="lt-why-card">
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.55rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                    {"desc" in item ? (
                      item.desc
                    ) : (
                      <>
                        {item.descBefore}
                        <Link href={item.link.href} style={{ color: "#6C4CFF", fontWeight: 600 }}>
                          {item.link.label}
                        </Link>
                        {item.descAfter}
                      </>
                    )}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lt-section-alt">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Features</div>
              </div>
              <h2 className="lt-h2">Engineered for Accessibility, Clarity, and Scale</h2>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {features.map((item, index) => (
                <article key={item.title} className="lt-why-card">
                  <div
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: "#6C4CFF",
                      marginBottom: "0.65rem",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.55rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lt-section">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Portfolio</div>
              </div>
              <h2 className="lt-h2">Real Education Work Built by DEVTYX</h2>
            </div>
            <div style={{ display: "grid", justifyContent: "center" }}>
              {portfolioProjects.map((project) => (
                <Link
                  key={project.href}
                  href={project.href}
                  className="lt-card"
                  style={{ width: "min(100%, 560px)" }}
                >
                  <div className="lt-card-img lt-card-img-wide">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, 560px"
                      className="object-cover"
                      style={{ objectPosition: project.position }}
                      unoptimized={!isOptimizableImageSrc(project.image)}
                    />
                  </div>
                  <div className="lt-card-body">
                    <h3 className="lt-card-title" style={{ fontSize: "1.05rem" }}>{project.title}</h3>
                    <p className="lt-card-excerpt" style={{ margin: "0.45rem 0 0.85rem" }}>{project.desc}</p>
                    <span className="lt-card-read">View project →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="lt-section-alt">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Process</div>
              </div>
              <h2 className="lt-h2">Our 5-Step Process</h2>
            </div>
            <div
              className="lt-process-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {processSteps.map((step) => (
                <article key={step.step} className="lt-why-card">
                  <div
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: "#6C4CFF",
                      marginBottom: "0.65rem",
                    }}
                  >
                    {step.step}
                  </div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.5rem" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lt-section">
          <div className="brelyx-container">
            <div
              className="lt-detail-split"
              style={{ display: "grid", gap: "2.5rem", gridTemplateColumns: "1.15fr 0.85fr", alignItems: "center" }}
            >
              <div>
                <div className="lt-kicker">Why DEVTYX</div>
                <h2 className="lt-h2">Built for Real Learners, Not Bloated Templates</h2>
                <p className="lt-lead" style={{ maxWidth: "38rem" }}>
                  Founded in 2021, DEVTYX brings 5+ years of web development, custom LMS/software, and
                  SEO experience. We don&apos;t force your programs into rigid templates or cookie-cutter
                  packages—every website or learning platform is built around your curriculum, admissions
                  goals, and student experience.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
                {trustStats.map((item) => (
                  <div key={item.label} className="lt-why-card" style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#6C4CFF", letterSpacing: "-0.03em" }}>
                      {item.num}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "#6B7280", marginTop: "0.3rem" }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="lt-section-alt">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Guides</div>
              </div>
              <h2 className="lt-h2">Related Services & Guides</h2>
            </div>
            <div
              className="lt-portfolio-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
            >
              {resources.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="lt-why-card"
                  style={{ textDecoration: "none", color: "inherit", display: "block" }}
                >
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.5rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                  <span className="lt-card-read" style={{ marginTop: "0.85rem" }}>{item.cta}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <EducationFaqSection />

        <div className="dark-cta-band">
          <div className="brelyx-container">
            <h2 className="dark-cta-h2">Ready to Grow Student Enrollments Online?</h2>
            <p
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: "0.97rem",
                lineHeight: 1.8,
                maxWidth: "560px",
                margin: "0 auto 2rem",
              }}
            >
              Share your current website or eLearning idea, and we&apos;ll send back a free website, speed,
              and SEO review.
            </p>
            <Link href="/contact" className="dark-cta-btn">
              Request Your Free Website Audit →
            </Link>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", marginTop: "2rem" }}>
              <a href={`mailto:${BUSINESS_EMAIL}`} style={{ color: "inherit" }}>{BUSINESS_EMAIL}</a>
              {" · "}
              <a href={`tel:${BUSINESS_PHONE_E164}`} style={{ color: "inherit" }}>{BUSINESS_PHONE}</a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
