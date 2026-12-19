"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import LetsTalkButton from "@/components/LetsTalkButton";

const navLinks: [string, string][] = [
  ["Portfolio", "/portfolio"],
  ["Blog", "/blog"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

type ServiceNavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

type ServiceNavItem = {
  label: string;
  href: string;
  subItems?: ServiceNavLink[];
};

// Hardcoded on purpose — the services dropdown should not depend on the
// database or any JSON data file, so it always renders even if that data changes.

const serviceLinks: ServiceNavItem[] = [
  {
    label: "Web & Custom Software",
    href: "/services/web-custom-software",
    subItems: [
      {
        label: "Custom Web Development",
        href: "/custom-web-development-services",
        children: [
          {
            label: "Custom E-Commerce Development",
            href: "/custom-ecommerce-website-development-services",
          },
          { label: "Custom LMS Development", href: "/custom-lms-development" },
        ],
      },
      { label: "Web Design Services", href: "/services/web-design-services" },
      { label: "Software Development Partner", href: "/software-development-partner" },
      { label: "React Development", href: "/outsource-react-development" },
      { label: "CRM Software Development", href: "/crm-software-development" },
      { label: "Crowdfunding Website", href: "/crowdfunding-website-development" },
    ],
  },
  {
    label: "Mobile & Experience",
    href: "/services/mobile-experience",
    subItems: [
      { label: "Enterprise App", href: "/enterprise-app-development" },
      { label: "Hybrid App", href: "/hybrid-app-development" },
      { label: "Native App", href: "/native-app-development" },
      { label: "Music App", href: "/music-app-developers" },
      { label: "Grocery App", href: "/grocery-app-development" },
      { label: "Salon App", href: "/salon-app-development" },
      { label: "Mobile App Consultation", href: "/mobile-app-consultation" },
      { label: "App for Startups", href: "/app-development-for-startups" },
      { label: "React Native Development", href: "/outsource-react-native-development" },
    ],
  },
  { label: "Data & AI", href: "/services/data-ai" },
  { label: "Cloud, DevOps & Security", href: "/services/cloud-devops-security" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Digital Strategy & Product Consulting", href: "/services/digital-strategy-consulting" },
];

const industryLinks: { label: string; href: string }[] = [
  { label: "eCommerce", href: "/industries/ecommerce" },
  { label: "Construction", href: "/industries/construction" },
  { label: "Healthcare", href: "/industries/healthcare-medical" },
  { label: "Fashion & Beauty", href: "/industries/fashion-beauty" },
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Education", href: "/industries/education" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [servicesSubOpen, setServicesSubOpen] = useState<string | null>(null);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState<string | null>(null);
  const [nestedOpen, setNestedOpen] = useState<string | null>(null);
  const [mobileNestedOpen, setMobileNestedOpen] = useState<string | null>(null);
  const { data: session } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = scrolled || hovered;

  return (
    <>
      {/* ━━━ MOBILE NAV ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="md:hidden">
        <div className={`brelyx-mobile-nav ${menuOpen ? "open" : ""}`}>
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-white transition-colors"
            aria-label="Close"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          <div className="brelyx-mobile-nav-scroll">
            <div className="brelyx-mobile-nav-list">
              <div className="brelyx-mobile-nav-item">
                <button
                  type="button"
                  className="brelyx-mobile-nav-row brelyx-mobile-nav-row-toggle"
                  onClick={() => setMobileServicesOpen((open) => !open)}
                  aria-expanded={mobileServicesOpen}
                >
                  Services
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    viewBox="0 0 24 24"
                    style={{ transform: mobileServicesOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}
                  >
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {mobileServicesOpen && (
                  <div className="brelyx-mobile-nav-submenu">
                    {serviceLinks.map((item) =>
                      item.subItems ? (
                        <div key={item.href} className="brelyx-mobile-nav-subgroup">
                          <button
                            type="button"
                            className="brelyx-mobile-nav-subrow brelyx-mobile-nav-subrow-toggle"
                            onClick={() => setMobileSubOpen((open) => (open === item.href ? null : item.href))}
                            aria-expanded={mobileSubOpen === item.href}
                          >
                            {item.label}
                            <svg
                              width="12"
                              height="12"
                              fill="none"
                              viewBox="0 0 24 24"
                              style={{ transform: mobileSubOpen === item.href ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}
                            >
                              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                          {mobileSubOpen === item.href && (
                            <div className="brelyx-mobile-nav-subitems">
                              {item.subItems.map((sub) => (
                                <div key={sub.href}>
                                  <div className="brelyx-mobile-nav-nestrow">
                                    <Link href={sub.href} className="brelyx-mobile-nav-subitem" onClick={() => setMenuOpen(false)}>
                                      {sub.label}
                                    </Link>
                                    {sub.children && sub.children.length > 0 && (
                                      <button
                                        type="button"
                                        className="brelyx-mobile-nav-arrow"
                                        aria-expanded={mobileNestedOpen === sub.href}
                                        aria-label={`${mobileNestedOpen === sub.href ? "Close" : "Open"} ${sub.label}`}
                                        onClick={() =>
                                          setMobileNestedOpen((open) => (open === sub.href ? null : sub.href))
                                        }
                                      >
                                        <svg
                                          width="12"
                                          height="12"
                                          fill="none"
                                          viewBox="0 0 24 24"
                                          style={{
                                            transform: mobileNestedOpen === sub.href ? "rotate(90deg)" : "none",
                                            transition: "transform 0.2s",
                                          }}
                                        >
                                          <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                      </button>
                                    )}
                                  </div>
                                  {sub.children && mobileNestedOpen === sub.href &&
                                    sub.children.map((child) => (
                                      <Link
                                        key={child.href}
                                        href={child.href}
                                        className="brelyx-mobile-nav-subitem brelyx-mobile-nav-subitem-nested"
                                        onClick={() => setMenuOpen(false)}
                                      >
                                        {child.label}
                                      </Link>
                                    ))}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div key={item.href} className="brelyx-mobile-nav-subgroup">
                          <Link href={item.href} className="brelyx-mobile-nav-subrow" onClick={() => setMenuOpen(false)}>
                            {item.label}
                          </Link>
                        </div>
                      )
                    )}
                    <Link href="/services" className="brelyx-mobile-nav-subrow brelyx-mobile-nav-services-all" onClick={() => setMenuOpen(false)}>
                      All Services →
                    </Link>
                  </div>
                )}
              </div>

              <div className="brelyx-mobile-nav-item">
                <button
                  type="button"
                  className="brelyx-mobile-nav-row brelyx-mobile-nav-row-toggle"
                  onClick={() => setMobileIndustriesOpen((open) => !open)}
                  aria-expanded={mobileIndustriesOpen}
                >
                  Industries
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    viewBox="0 0 24 24"
                    style={{ transform: mobileIndustriesOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}
                  >
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {mobileIndustriesOpen && (
                  <div className="brelyx-mobile-nav-submenu">
                    {industryLinks.map((item) => (
                      <div key={item.href} className="brelyx-mobile-nav-subgroup">
                        <Link href={item.href} className="brelyx-mobile-nav-subrow" onClick={() => setMenuOpen(false)}>
                          {item.label}
                        </Link>
                      </div>
                    ))}
                    <Link href="/industries" className="brelyx-mobile-nav-subrow brelyx-mobile-nav-services-all" onClick={() => setMenuOpen(false)}>
                      All Industries →
                    </Link>
                  </div>
                )}
              </div>

              {navLinks.map(([label, href]) => (
                <Link key={label} href={href} className="brelyx-mobile-nav-row" onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              ))}
              {session?.user?.role === "admin" && (
                <Link href="/admin" className="brelyx-mobile-nav-row" onClick={() => setMenuOpen(false)}>
                  Admin
                </Link>
              )}
              {session ? (
                <Link
                  href="#"
                  className="brelyx-mobile-nav-row"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    signOut();
                  }}
                >
                  Logout
                </Link>
              ) : (
                <Link href="/login" className="brelyx-mobile-nav-row" onClick={() => setMenuOpen(false)}>
                  Login
                </Link>
              )}
            </div>

            <LetsTalkButton onOptionSelect={() => setMenuOpen(false)} />
          </div>
        </div>
      </div>

      {/* ━━━ HEADER ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <header
        className={`brelyx-header ${active ? "brelyx-header--active" : ""}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="brelyx-container brelyx-header-inner">
          <Link href="/" className="brelyx-header-logo">
            <Image
              src={active ? "/images/logoforlight.png" : "/images/logo.png"}
              alt="DEVTYX"
              width={160}
              height={44}
              className="object-contain"
              priority
            />
          </Link>

          <nav className="brelyx-header-nav">
            <div
              className="brelyx-nav-dropdown"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => {
                setServicesOpen(false);
                setServicesSubOpen(null);
                setNestedOpen(null);
              }}
            >
              <Link href="/services" className="brelyx-nav-link brelyx-nav-link-dropdown">
                Services
                <svg width="11" height="11" fill="none" viewBox="0 0 24 24">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              {servicesOpen && (
                <div className="brelyx-nav-dropdown-menu">
                  {serviceLinks.map((item) =>
                    item.subItems ? (
                      <div
                        key={item.href}
                        className="brelyx-nav-dropdown-subwrap"
                        onMouseEnter={() => setServicesSubOpen(item.href)}
                        onMouseLeave={() => setServicesSubOpen(null)}
                      >
                        <Link href={item.href} className="brelyx-nav-dropdown-item brelyx-nav-dropdown-item-parent">
                          {item.label}
                          <svg width="9" height="9" fill="none" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                        {servicesSubOpen === item.href && (
                          <div className="brelyx-nav-dropdown-submenu">
                            {item.subItems.map((sub) => (
                              <div key={sub.href}>
                                <div className="brelyx-nav-dropdown-nestrow">
                                  <Link href={sub.href} className="brelyx-nav-dropdown-item">
                                    {sub.label}
                                  </Link>
                                  {sub.children && sub.children.length > 0 && (
                                    <button
                                      type="button"
                                      className="brelyx-nav-dropdown-arrow"
                                      aria-expanded={nestedOpen === sub.href}
                                      aria-label={`${nestedOpen === sub.href ? "Close" : "Open"} ${sub.label}`}
                                      onClick={() =>
                                        setNestedOpen((open) => (open === sub.href ? null : sub.href))
                                      }
                                    >
                                      <svg
                                        width="11"
                                        height="11"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        style={{
                                          transform: nestedOpen === sub.href ? "rotate(90deg)" : "none",
                                          transition: "transform 0.2s",
                                        }}
                                      >
                                        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </button>
                                  )}
                                </div>
                                {sub.children && nestedOpen === sub.href &&
                                  sub.children.map((child) => (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      className="brelyx-nav-dropdown-item brelyx-nav-dropdown-nested"
                                    >
                                      {child.label}
                                    </Link>
                                  ))}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link key={item.href} href={item.href} className="brelyx-nav-dropdown-item">
                        {item.label}
                      </Link>
                    )
                  )}
                  <Link href="/services" className="brelyx-nav-dropdown-item brelyx-nav-dropdown-item-all">
                    All Services →
                  </Link>
                </div>
              )}
            </div>
            <div
              className="brelyx-nav-dropdown"
              onMouseEnter={() => setIndustriesOpen(true)}
              onMouseLeave={() => setIndustriesOpen(false)}
            >
              <Link href="/industries" className="brelyx-nav-link brelyx-nav-link-dropdown">
                Industries
                <svg width="11" height="11" fill="none" viewBox="0 0 24 24">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              {industriesOpen && (
                <div className="brelyx-nav-dropdown-menu">
                  {industryLinks.map((item) => (
                    <Link key={item.href} href={item.href} className="brelyx-nav-dropdown-item">
                      {item.label}
                    </Link>
                  ))}
                  <Link href="/industries" className="brelyx-nav-dropdown-item brelyx-nav-dropdown-item-all">
                    All Industries →
                  </Link>
                </div>
              )}
            </div>
            {navLinks.map(([label, href]) => (
              <Link key={href} href={href} className="brelyx-nav-link">
                {label}
              </Link>
            ))}
          </nav>

          <div className="brelyx-header-actions">
            {session?.user?.role === "admin" && (
              <Link href="/admin" className="brelyx-nav-link hidden md:inline-flex">
                Admin
              </Link>
            )}
            {session ? (
              <button
                type="button"
                onClick={() => signOut()}
                className="brelyx-nav-link hidden md:inline-flex"
                style={{ background: "none", border: "none", cursor: "pointer" }}
              >
                Logout
              </button>
            ) : (
              <Link href="/login" className="brelyx-nav-link hidden md:inline-flex">
                Login
              </Link>
            )}
            <LetsTalkButton wrapClassName="lt-talk-wrap hidden md:inline-flex" />
            <button
              className={`brelyx-hamburger ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
