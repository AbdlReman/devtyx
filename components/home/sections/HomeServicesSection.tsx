"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { specializedServices } from "@/lib/data/specialized-services";
import { services } from "../data/home-data";

function SpecializedOfferingsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = specializedServices.length;

  const updateActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.querySelector<HTMLElement>("[data-offer-slide]");
    if (!first) return;
    const slideWidth = first.offsetWidth + 12; // gap
    const index = Math.round(track.scrollLeft / slideWidth);
    setActive(Math.max(0, Math.min(total - 1, index)));
  }, [total]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateActive, { passive: true });
    return () => track.removeEventListener("scroll", updateActive);
  }, [updateActive]);

  function scrollToIndex(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelectorAll<HTMLElement>("[data-offer-slide]")[index];
    if (!slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }

  function step(dir: -1 | 1) {
    scrollToIndex(Math.max(0, Math.min(total - 1, active + dir)));
  }

  return (
    <div className="home-offerings">
      <p
        className="lt-lead lt-center"
        style={{ maxWidth: "520px", margin: "0 auto 1.5rem", fontSize: "0.95rem" }}
      >
        Explore our specialized offerings:
      </p>

      {/* Desktop / tablet wrap */}
      <div className="home-offerings-wrap">
        {specializedServices.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="lt-tech-tag"
            style={{
              textDecoration: "none",
              padding: "0.55rem 1rem",
              fontSize: "0.82rem",
              fontWeight: 600,
            }}
          >
            {s.label}
          </Link>
        ))}
      </div>

      {/* Mobile carousel */}
      <div className="home-offerings-carousel">
        <div className="home-offerings-track" ref={trackRef}>
          {specializedServices.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              data-offer-slide
              className="home-offerings-slide lt-why-card"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="home-offerings-slide-title">{s.label}</div>
              <p className="home-offerings-slide-blurb">{s.blurb}</p>
              <span className="home-offerings-slide-cta">Explore →</span>
            </Link>
          ))}
        </div>

        <div className="home-offerings-controls">
          <button
            type="button"
            className="home-offerings-nav"
            aria-label="Previous offering"
            onClick={() => step(-1)}
            disabled={active === 0}
          >
            ←
          </button>
          <div className="home-offerings-dots" role="tablist" aria-label="Specialized offerings">
            {specializedServices.map((s, i) => (
              <button
                key={s.href}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to ${s.label}`}
                className={`home-offerings-dot${i === active ? " is-active" : ""}`}
                onClick={() => scrollToIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="home-offerings-nav"
            aria-label="Next offering"
            onClick={() => step(1)}
            disabled={active === total - 1}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

const FEATURED_HREFS = [
  "/services/web-custom-software",
  "/services/mobile-experience",
  "/services/data-ai",
];

export default function HomeServicesSection() {
  const featured = services.slice(0, 3);

  return (
    <section id="services" className="lt-section-alt">
      <div className="brelyx-container">
        {/* Centered header */}
        <div className="lt-svc-header">
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">What We Build</div>
          </div>
          <h2 className="lt-h2 lt-center" style={{ marginBottom: "1rem" }}>
            End-to-End Digital Products{" "}
            <br />
            That Drive Growth
          </h2>
          <p className="lt-lead lt-center" style={{ maxWidth: "500px", margin: "0 auto" }}>
            From strategy to deployment, we deliver web, mobile, cloud, and AI solutions that
            help ambitious teams ship faster and scale with confidence.
          </p>
        </div>

        {/* 3-column service cards */}
        <div className="lt-svc-grid">
          {featured.map((svc, i) => (
            <Link
              key={svc.title}
              href={FEATURED_HREFS[i] ?? "/services"}
              className={`lt-svc-card ${i === 1 ? "lt-svc-card-active" : ""}`}
            >
              <div className="lt-svc-icon">{svc.icon}</div>
              <h3 className="lt-svc-title">{svc.title}</h3>
              <p className="lt-svc-desc">{svc.description}</p>
              <span className="lt-svc-link">View Service <span>→</span></span>
            </Link>
          ))}
        </div>

        <div style={{ marginTop: "3.5rem" }}>
          <SpecializedOfferingsCarousel />
        </div>

        {/* All services link */}
        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link href="/services" className="lt-btn">View All Services →</Link>
        </div>
      </div>
    </section>
  );
}
