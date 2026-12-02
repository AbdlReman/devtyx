import Link from "next/link";

export default function CrowdWhatIsSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="lt-kicker">Definition</div>
          </div>
          <h2 className="lt-h2" style={{ marginBottom: "1rem" }}>
            What Is Crowdfunding Website Development?
          </h2>
          <p className="lt-lead">
            Crowdfunding website development is the design and engineering of a web platform where
            creators or organisations publish campaigns and many supporters contribute toward a goal
            — donations, pre-orders, loans or investments — with a public site, creator and backer
            accounts, and an admin console.
          </p>
        </div>

        <div
          style={{
            borderRadius: "1.5rem",
            overflow: "hidden",
            border: "1px solid #E5E7EB",
            boxShadow: "0 20px 50px rgba(108,76,255,0.12)",
            marginBottom: "2rem",
            background: "#0B1220",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/crowdfunding/clean-modern-hero-illustration-1.jpg"
            alt="Custom crowdfunding website and platform development illustration"
            width={1600}
            height={900}
            loading="eager"
            style={{ width: "100%", height: "auto", maxWidth: "100%", display: "block" }}
          />
        </div>

        <p
          className="lt-lead"
          style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto" }}
        >
          A custom build makes sense when you want your own brand, fee model, multiple creators,
          approvals, payouts or integrations. For models, risks and budgeting in depth, read our{" "}
          <Link href="/blog/crowdfunding-website-development" style={{ color: "#6C4CFF", fontWeight: 600 }}>
            crowdfunding website development guide
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
