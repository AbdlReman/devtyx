export default function EcommerceWhySection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div
          className="lt-detail-split"
          style={{
            display: "grid",
            gap: "2.5rem",
            gridTemplateColumns: "1.15fr 0.85fr",
            alignItems: "center",
          }}
        >
          <div>
            <div className="lt-kicker">Why DEVTYX</div>
            <h2 className="lt-h2">Your Long-Term eCommerce Engineering Partner</h2>
            <p className="lt-lead" style={{ maxWidth: "38rem" }}>
              Founded in 2021, DEVTYX brings 5+ years of hands-on web development, eCommerce, and SEO
              experience to growing brands. We don&apos;t lock you into bloated templates or
              cookie-cutter packages—every store is scoped around your catalog, conversion goals, and
              growth roadmap.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.85rem",
            }}
          >
            {[
              { num: "2021", label: "Founded" },
              { num: "5+", label: "Years building stores" },
              { num: "70+", label: "Products delivered" },
              { num: "98%", label: "Client satisfaction" },
            ].map((item) => (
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
  );
}
