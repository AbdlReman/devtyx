import Link from "next/link";

const packages = [
  {
    name: "Websites",
    price: "Starting at $300",
    detail: "Conversion-focused business sites with responsive design and a clear path to inquiry.",
    href: "/services/web-custom-software",
  },
  {
    name: "Online stores",
    price: "Starting at $600",
    detail: "eCommerce builds for catalogs, checkout, and day-to-day store management.",
    href: "/custom-ecommerce-website-development-services",
  },
  {
    name: "Mobile apps",
    price: "Starting at $699",
    detail: "iOS, Android, and cross-platform apps scoped around your core user journeys.",
    href: "/services/mobile-experience",
  },
];

export default function HomePackagesSection() {
  return (
    <section className="lt-section home-packages-section">
      <div className="brelyx-container">
        <div className="home-packages-head">
          <div className="lt-kicker">Packages</div>
          <h2 className="lt-h2">Packages starting at $300</h2>
          <p className="lt-lead">
            Published starting prices for websites, stores, and apps. Larger platforms are scoped after a free quote.
          </p>
        </div>

        <div className="home-packages-grid">
          {packages.map((pkg) => (
            <Link key={pkg.name} href={pkg.href} className="home-package-card">
              <div className="home-package-name">{pkg.name}</div>
              <div className="home-package-price">{pkg.price}</div>
              <p className="home-package-detail">{pkg.detail}</p>
              <span className="home-package-link">View packages →</span>
            </Link>
          ))}
        </div>

        <div className="home-packages-cta">
          <Link href="/contact" className="lt-btn">Get a Free Quote →</Link>
        </div>
      </div>
    </section>
  );
}
