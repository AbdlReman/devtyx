"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitContactMessage, type ContactActionState } from "@/lib/actions/contact";

const budgetOptions = ["Under $1K", "$1K – $5K", "Under $10K", "$10K – $50K", "$50K – $150K", "$150K – $500K", "$500K+"] as const;

export default function ReactHeroQuoteForm() {
  const [state, formAction, pending] = useActionState<ContactActionState, FormData>(
    submitContactMessage,
    undefined
  );
  const [dismissedSuccess, setDismissedSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
      setDismissedSuccess(false);
    }
  }, [state?.success]);

  if (state?.success && !dismissedSuccess) {
    return (
      <div className="lt-form-card" style={{ padding: "1.5rem 1.35rem" }}>
        <div className="lt-form-success">
          <div className="lt-form-success-icon">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#111827", marginBottom: "0.35rem" }}>
              Request sent
            </h3>
            <p style={{ fontSize: "0.82rem", color: "#6B7280", lineHeight: 1.55 }}>
              Thanks — our team will reply within one business day to arrange a free discovery call.
            </p>
          </div>
          <button type="button" className="lt-chip-btn" onClick={() => setDismissedSuccess(true)}>
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="lt-form-card" style={{ padding: "1.35rem 1.25rem" }}>
      <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "#111827", marginBottom: "0.25rem" }}>
        Book a free discovery call
      </h3>
      <p style={{ fontSize: "0.76rem", color: "#9CA3AF", marginBottom: "1.1rem", lineHeight: 1.45 }}>
        Tell us about your React product. We reply within one business day.
      </p>

      <form
        ref={formRef}
        action={formAction}
        style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}
      >
        <input type="hidden" name="source" value="Outsource React JS Development — Hero" />
        <input type="hidden" name="services" value="Outsource React JS Development" />

        <div>
          <label className="lt-form-label">
            Full Name <span style={{ color: "#6C4CFF" }}>*</span>
          </label>
          <input name="name" className="lt-input" placeholder="Alex Johnson" required />
        </div>

        <div>
          <label className="lt-form-label">
            Work Email <span style={{ color: "#6C4CFF" }}>*</span>
          </label>
          <input name="email" type="email" className="lt-input" placeholder="you@company.com" required />
        </div>

        <div style={{ display: "grid", gap: "0.95rem", gridTemplateColumns: "1fr 1fr" }} className="lt-form-2col">
          <div>
            <label className="lt-form-label">Company</label>
            <input name="company" className="lt-input" placeholder="Company name" />
          </div>
          <div>
            <label className="lt-form-label">Budget</label>
            <div style={{ position: "relative" }}>
              <select name="budget" className="lt-select" style={{ paddingRight: "2.5rem" }} defaultValue="">
                <option value="">Select range</option>
                {budgetOptions.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
              <div
                style={{
                  pointerEvents: "none",
                  position: "absolute",
                  right: "0.875rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#9CA3AF",
                }}
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div>
          <label className="lt-form-label">
            Project Details <span style={{ color: "#6C4CFF" }}>*</span>
          </label>
          <textarea
            name="message"
            className="lt-textarea"
            rows={3}
            style={{ minHeight: "4.75rem" }}
            defaultValue="I'd like a free discovery call about outsourcing React JS development. "
            placeholder="Web app, Next.js, React Native, team size, timeline…"
            required
          />
        </div>

        {state?.error && <p className="lt-form-error-text">{state.error}</p>}

        <button
          type="submit"
          className="lt-btn"
          style={{ width: "100%", padding: "0.85rem 1.35rem", marginTop: "0.1rem" }}
          disabled={pending}
        >
          {pending ? "Sending…" : "Book Free Discovery Call →"}
        </button>
        <p style={{ fontSize: "0.7rem", color: "#9CA3AF", lineHeight: 1.45, margin: 0, textAlign: "center" }}>
          No obligation. You own the code from day one.
        </p>
      </form>
    </div>
  );
}
