import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { isOptimizableImageSrc } from "@/lib/image";
import { BUSINESS_EMAIL, BUSINESS_PHONE, BUSINESS_PHONE_E164 } from "@/lib/seo";
import {
  advantages,
  portfolioProjects,
  processSteps,
  reasons,
  resources,
  services,
  stackGroups,
  trustStats,
} from "./data/custom-ecommerce-data";
import CustomEcommerceFaqSection from "./sections/CustomEcommerceFaqSection";

const proofPoints = ["D2C stores", "Marketplaces", "B2B portals", "Headless commerce"];

export default function CustomEcommerceContent() {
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
                { name: "Custom Web Development", path: "/custom-web-development-services" },
                { name: "Custom E-Commerce", path: "/custom-ecommerce-website-development-services" },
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
                  ● Custom E-Commerce Development
                </div>
                <h1
                  className="hero-p-h1"
                  style={{
                    margin: "0 0 1rem",
                    maxWidth: "40rem",
                    fontSize: "clamp(1.7rem, 3.2vw, 2.7rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                    fontWeight: 800,
                  }}
                >
                  Custom E-Commerce Website Development Services{" "}
                  <span className="hero-p-h1-gradient">Built to Convert and Scale</span>
                </h1>
                <p
                  className="hero-p-sub"
                  style={{
                    margin: "0 0 1.5rem",
                    maxWidth: "38rem",
                    fontSize: "0.98rem",
                    lineHeight: 1.7,
                  }}
                >
                  As a <strong>custom e commerce website development company</strong>, DEVTYX designs
                  and engineers fast, conversion-focused online stores, B2B commerce portals, and
                  multi-vendor marketplaces tailored around your products, checkout flow, and backend
                  operations. Since 2021, our team has helped growing brands move beyond rigid templates
                  to storefronts they fully own and control.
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
                    Request a Free E-Commerce Consultation →
                  </Link>
                  <Link href="/portfolio" className="hero-p-ghost">
                    Explore Our Portfolio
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
                  src="/images/industries/ecommerce/clean-portfolio-style-image-featuring-2.jpg"
                  alt="Al Haram Store on a laptop, tablet, and phone"
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 40vw"
                  className="object-cover"
                  style={{ objectPosition: "center" }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="lt-section">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Why custom</div>
              </div>
              <h2 className="lt-h2">Why Choose Custom E-Commerce Website Development Over Templates?</h2>
              <p className="lt-lead" style={{ margin: "0.85rem auto 0" }}>
                Off-the-shelf themes work until your catalog grows, checkout needs custom logic, or
                plugin bloat slows down mobile speed. <strong>Custom e commerce website development</strong>{" "}
                removes those limits:
              </p>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
            >
              {advantages.map((item) => (
                <article key={item.title} className="lt-why-card">
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", marginBottom: "0.55rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lt-section-alt">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Services</div>
              </div>
              <h2 className="lt-h2">Our Custom E-Commerce Website Development Services</h2>
              <p className="lt-lead" style={{ margin: "0.85rem auto 0" }}>
                We provide end-to-end <strong>custom e commerce website development services</strong> for
                D2C brands, wholesalers, and marketplace founders:
              </p>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {services.map((item, index) => (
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
              <h2 className="lt-h2">Real E-Commerce Work Built by DEVTYX</h2>
            </div>
            <div
              className="lt-portfolio-grid"
              style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {portfolioProjects.map((project) => (
                <Link key={project.href} href={project.href} className="lt-card">
                  <div className="lt-card-img lt-card-img-wide">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, 33vw"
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
                <div className="lt-kicker">Stack</div>
              </div>
              <h2 className="lt-h2">Technology Stack We Use</h2>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {stackGroups.map((item) => (
                <article key={item.title} className="lt-why-card">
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
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Process</div>
              </div>
              <h2 className="lt-h2">Our E-Commerce Development Process</h2>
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

        <section className="lt-section-alt">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Why DEVTYX</div>
              </div>
              <h2 className="lt-h2">
                Why Partner with DEVTYX as Your Custom E-Commerce Website Development Company?
              </h2>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
            >
              {reasons.map((item) => (
                <article key={item.title} className="lt-why-card">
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
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Guides</div>
              </div>
              <h2 className="lt-h2">Related E-Commerce Resources</h2>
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
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", margin: 0 }}>{item.title}</h3>
                  <span className="lt-card-read" style={{ marginTop: "0.85rem" }}>{item.cta}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CustomEcommerceFaqSection />

        <div className="dark-cta-band">
          <div className="brelyx-container">
            <h2 className="dark-cta-h2">Ready to Build a Storefront You Truly Own?</h2>
            <p
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: "0.97rem",
                lineHeight: 1.8,
                maxWidth: "620px",
                margin: "0 auto 2rem",
              }}
            >
              Partner with a <strong>custom e-commerce website development company</strong> that builds
              for speed, SEO, and real conversion. Share your goals and we&apos;ll map out the right
              architecture, timeline, and scope.
            </p>
            <Link href="/contact" className="dark-cta-btn">
              Get Your Custom E-Commerce Proposal →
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
