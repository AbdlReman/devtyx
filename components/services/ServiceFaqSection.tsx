"use client";

import { useState } from "react";
import type { ServiceFaqItem } from "@/lib/models/service";

export default function ServiceFaqSection({
  title,
  items,
}: {
  title: string;
  items: ServiceFaqItem[];
}) {
  const [openKey, setOpenKey] = useState<number | null>(0);

  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 3rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">FAQ</div>
          </div>
          <h2 className="lt-h2">{title} FAQs</h2>
          <p className="lt-lead" style={{ maxWidth: "520px", margin: "0 auto" }}>
            Platform choice, redesigns, mobile experience, and launch.
          </p>
        </div>

        <div className="faq-list" style={{ maxWidth: "820px", margin: "0 auto" }}>
          {items.map((item, i) => {
            const isOpen = openKey === i;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? "faq-open" : ""}`}>
                <button
                  className="faq-trigger"
                  onClick={() => setOpenKey(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="faq-body">
                  <div className="faq-body-inner">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
