import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { BUSINESS_EMAIL, BUSINESS_PHONE, BUSINESS_PHONE_E164 } from "@/lib/seo";
import {
  engagementModels,
  processSteps,
  relatedLinks,
  solutions,
  stackGroups,
  whyPoints,
} from "./data/outsource-react-native-data";
import ReactNativeFaqSection from "./sections/ReactNativeFaqSection";

const proofPoints = ["iOS & Android", "Dedicated developers", "Staff augmentation", "You own the code"];

export default function OutsourceReactNativeContent() {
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
                { name: "Mobile & Experience", path: "/services/mobile-experience" },
                { name: "Outsource React Native", path: "/outsource-react-native-development" },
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
                  ● Outsource React Native Development
                </div>
                <h1
                  className="hero-p-h1"
                  style={{
                    margin: "0 0 1rem",
                    maxWidth: "40rem",
                    fontSize: "clamp(1.7rem, 3.2vw, 2.65rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                    fontWeight: 800,
                  }}
                >
                  Outsource React Native Development for Faster iOS & Android Releases
                </h1>
                <p
                  className="hero-p-sub"
                  style={{
                    margin: "0 0 1rem",
                    maxWidth: "38rem",
                    fontSize: "0.98rem",
                    lineHeight: 1.7,
                  }}
                >
                  Launch cross-platform mobile apps without the hiring overhead of building an in-house
                  mobile team. Through our <strong>React Native outsourcing services</strong>, DEVTYX pairs
                  you with senior engineers who design, build, test, and maintain production-ready iOS and
                  Android applications from a single, maintainable codebase.
                </p>
                <p
                  className="hero-p-sub"
                  style={{
                    margin: "0 0 1.5rem",
                    maxWidth: "38rem",
                    fontSize: "0.98rem",
                    lineHeight: 1.7,
                  }}
                >
                  Whether you need a full product team to build from scratch or want to{" "}
                  <strong>outsource React Native developers</strong> to accelerate your existing roadmap, we
                  deliver clean architecture, smooth native performance, and transparent sprint execution.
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
                <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
                  <Link href="/contact" className="hero-p-btn">
                    Book a Free React Native Consultation →
                  </Link>
                  <Link href="/portfolio" className="hero-p-ghost">
                    View Our Mobile App Work
                  </Link>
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
                  src="/images/native-app/01-hero-native-mobile-app-development.webp"
                  alt="Mobile app screens for iOS and Android"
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
                <div className="lt-kicker">Why DEVTYX</div>
              </div>
              <h2 className="lt-h2">Why Outsource React Native App Development Services to DEVTYX?</h2>
              <p className="lt-lead" style={{ margin: "0.85rem auto 0" }}>
                Building separate native iOS and Android teams doubles your hiring time and maintenance
                costs. <strong>React Native development outsourcing</strong> gives you a single
                cross-platform codebase backed by an engineering team that has been shipping production web
                and mobile software since 2021.
              </p>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
            >
              {whyPoints.map((item) => (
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
                <div className="lt-kicker">Solutions</div>
              </div>
              <h2 className="lt-h2">Our Outsource React Native Development Solutions</h2>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {solutions.map((item, index) => (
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
                  <p style={{ fontSize: "0.86rem", color: "#6B7280", lineHeight: 1.7, margin: 0 }}>
                    {item.desc.includes("outsource a React Native developer") ? (
                      <>
                        {item.desc.split("outsource a React Native developer")[0]}
                        <strong>outsource a React Native developer</strong>
                        {item.desc.split("outsource a React Native developer")[1]}
                      </>
                    ) : (
                      item.desc
                    )}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lt-section">
          <div className="brelyx-container">
            <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Engagement</div>
              </div>
              <h2 className="lt-h2">Flexible React Native Outsourcing Engagement Models</h2>
            </div>
            <div
              className="lt-why-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {engagementModels.map((item) => (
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
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Stack</div>
              </div>
              <h2 className="lt-h2">Our React Native Tech Stack</h2>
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
            <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Process</div>
              </div>
              <h2 className="lt-h2">How Our Outsourced React Native Development Process Works</h2>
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
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="lt-kicker">Related</div>
              </div>
              <h2 className="lt-h2">Related Mobile Development Services</h2>
            </div>
            <div
              className="lt-portfolio-grid"
              style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {relatedLinks.map((item) => (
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

        <ReactNativeFaqSection />

        <div className="dark-cta-band">
          <div className="brelyx-container">
            <h2 className="dark-cta-h2">Ready to Outsource Your React Native App Development?</h2>
            <p
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: "0.97rem",
                lineHeight: 1.8,
                maxWidth: "640px",
                margin: "0 auto 2rem",
              }}
            >
              Tell us about your mobile app goals, timeline, or current codebase. We will put together a
              practical technical plan and team recommendation—no obligation.
            </p>
            <Link href="/contact" className="dark-cta-btn">
              Schedule Your Free Consultation →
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
