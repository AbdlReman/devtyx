import Image from "next/image";
import Link from "next/link";

export default function HomeAboutSection() {
  return (
    <section className="lt-section">
      <div className="brelyx-container">
        <div className="about-grid">
          {/* Left — content */}
          <div>
            <div className="lt-kicker">About DEVTYX</div>
            <h2 className="lt-h2" style={{ marginBottom: "1.25rem" }}>
              Our Journey, Vision,{" "}
              <br />
              And Values
            </h2>
            <p className="lt-lead" style={{ marginBottom: "1rem" }}>
              Since 2021, DEVTYX has been delivering digital products that combine deep technical
              expertise with a genuine understanding of business outcomes. We have delivered 70+
              products for clients across 23+ countries.
            </p>
            <p className="lt-lead" style={{ marginBottom: "2rem" }}>
              Our values are simple: build with integrity, deliver with precision, and always design for the
              people who use them. From discovery to deployment, we are your growth partner.
            </p>
            <Link href="/contact" className="lt-btn">Get a Free Quote →</Link>
          </div>

          {/* Right — image */}
          <div className="about-img-wrap">
            <div className="about-img-inner">
              <Image
                src="/images/service_4.jpeg"
                alt="Our Team"
                fill
                className="object-cover"
              />
            </div>
            <Link href="/reviews" className="about-star-badge">
              <div className="about-star-text">★★★★★</div>
              <div className="about-star-label">5 Star Reviews</div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
