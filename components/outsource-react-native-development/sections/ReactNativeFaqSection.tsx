"use client";

import Link from "next/link";
import { useState } from "react";
import { faqItems } from "../data/outsource-react-native-data";

const strongPhrases = [
  "React Native consulting and outsourcing services",
  "outsourcing React Native development",
  "outsource a React Native developer",
];

function renderAnswer(text: string) {
  const pattern = new RegExp(`(${strongPhrases.join("|")}|Native App Development)`, "g");
  return text.split(pattern).map((part, index) => {
    if (part === "Native App Development") {
      return (
        <Link key={index} href="/native-app-development" style={{ color: "#6C4CFF", fontWeight: 600 }}>
          {part}
        </Link>
      );
    }
    if (strongPhrases.includes(part)) return <strong key={index}>{part}</strong>;
    return part;
  });
}

export default function ReactNativeFaqSection() {
  const [openKey, setOpenKey] = useState<number | null>(0);

  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 3rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">FAQ</div>
          </div>
          <h2 className="lt-h2">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list" style={{ maxWidth: "820px", margin: "0 auto" }}>
          {faqItems.map((item, i) => {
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
                  <div className="faq-body-inner">{renderAnswer(item.a)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
