"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";
import type { ServiceKey } from "./ServiceModal";

interface HeaderProps {
  variant?: "home" | "portfolio" | "profile";
  onExploreService?: (key: ServiceKey) => void;
}

export default function Header({
  variant = "home",
  onExploreService,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const subtitle =
    variant === "portfolio"
      ? "PORTFOLIO & DELIVERIES"
      : variant === "profile"
        ? "CORPORATE PROFILE"
        : SITE_CONFIG.tagline;

  const waUrl =
    variant === "portfolio"
      ? getWhatsAppUrl(
          "Hello Open IT Solutions, I reviewed your Portfolio and would like to discuss a project"
        )
      : getWhatsAppUrl(
          "Hello Open IT Solutions, I would like to discuss a software project"
        );

  return (
    <>
      <header className={`header${scrolled ? " scrolled" : ""}`} id="navbar">
        <div className="nav-container">
          <Link href="/" className="brand-logo" aria-label="Open IT Solutions Home">
            <div className="logo-symbol">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-title">{SITE_CONFIG.name}</span>
              <span className="brand-tld">{subtitle}</span>
            </div>
          </Link>

          {variant === "home" && (
            <nav className="nav-menu">
              <div className="nav-item">
                <a href="#services" className="nav-link">
                  <span>Services</span>
                  <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </a>

                <div className="mega-menu">
                  <div className="mega-menu-grid">
                    <a
                      href="#services"
                      className="mega-menu-item explore-service-btn"
                      onClick={(e) => {
                        if (onExploreService) {
                          e.preventDefault();
                          onExploreService("web");
                        }
                      }}
                    >
                      <div className="mega-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                          <line x1="8" y1="21" x2="16" y2="21" />
                          <line x1="12" y1="17" x2="12" y2="21" />
                        </svg>
                      </div>
                      <div className="mega-content">
                        <h4>
                          Custom Web Development <span className="tag-badge">Popular</span>
                        </h4>
                        <p>Scalable React, Next.js, Python &amp; Node microservices architectures.</p>
                      </div>
                    </a>

                    <a
                      href="#services"
                      className="mega-menu-item explore-service-btn"
                      onClick={(e) => {
                        if (onExploreService) {
                          e.preventDefault();
                          onExploreService("mobile");
                        }
                      }}
                    >
                      <div className="mega-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                          <line x1="12" y1="18" x2="12.01" y2="18" />
                        </svg>
                      </div>
                      <div className="mega-content">
                        <h4>
                          iOS &amp; Android Apps <span className="tag-badge">Cross-Platform</span>
                        </h4>
                        <p>Flutter, React Native, Swift &amp; Kotlin with offline-first sync.</p>
                      </div>
                    </a>

                    <a
                      href="#services"
                      className="mega-menu-item explore-service-btn"
                      onClick={(e) => {
                        if (onExploreService) {
                          e.preventDefault();
                          onExploreService("ecommerce");
                        }
                      }}
                    >
                      <div className="mega-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="9" cy="21" r="1" />
                          <circle cx="20" cy="21" r="1" />
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                      </div>
                      <div className="mega-content">
                        <h4>E-Commerce Engines</h4>
                        <p>Magento 2, WordPress WooCommerce, Shopify &amp; headless storefronts.</p>
                      </div>
                    </a>

                    <a
                      href="#services"
                      className="mega-menu-item explore-service-btn"
                      onClick={(e) => {
                        if (onExploreService) {
                          e.preventDefault();
                          onExploreService("cms");
                        }
                      }}
                    >
                      <div className="mega-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                        </svg>
                      </div>
                      <div className="mega-content">
                        <h4>Headless &amp; Custom CMS</h4>
                        <p>Strapi, Sanity, Payload and enterprise WordPress engines.</p>
                      </div>
                    </a>

                    <a
                      href="#pos-ecosystem"
                      className="mega-menu-item explore-service-btn"
                      onClick={(e) => {
                        if (onExploreService) {
                          e.preventDefault();
                          onExploreService("pos");
                        }
                      }}
                    >
                      <div className="mega-icon" style={{ background: "#f5f3ff", borderColor: "#ede9fe", color: "#6366f1" }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <line x1="2" y1="10" x2="22" y2="10" />
                          <path d="M6 15h2v2H6z" />
                          <path d="M10 15h2v2h-2z" />
                          <path d="M14 15h4v2h-4z" />
                        </svg>
                      </div>
                      <div className="mega-content">
                        <h4>
                          Smart POS Systems <span className="tag-badge hot">Specialty</span>
                        </h4>
                        <p>Cloud &amp; offline retail/restaurant POS, thermal printer &amp; barcode sync.</p>
                      </div>
                    </a>

                    <a
                      href="#services"
                      className="mega-menu-item explore-service-btn"
                      onClick={(e) => {
                        if (onExploreService) {
                          e.preventDefault();
                          onExploreService("cloud");
                        }
                      }}
                    >
                      <div className="mega-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                        </svg>
                      </div>
                      <div className="mega-content">
                        <h4>Enterprise Cloud &amp; DevOps</h4>
                        <p>AWS/GCP architectures, Docker, Kubernetes &amp; CI/CD automation.</p>
                      </div>
                    </a>
                  </div>

                  <div className="mega-menu-footer">
                    <span>Looking for tailored project cost estimation?</span>
                    <a href="#estimator">Use Project Estimator &rarr;</a>
                  </div>
                </div>
              </div>

              <a href="#pos-ecosystem" className="nav-link">POS Systems</a>
              <Link href="/portfolio" className="nav-link">Portfolio</Link>
              <a href="#estimator" className="nav-link">Cost Estimator</a>
              <Link href="/profile" className="nav-link">Company Profile</Link>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>
          )}

          {variant === "portfolio" && (
            <nav className="nav-menu">
              <Link href="/" className="nav-link">&larr; Home</Link>
              <Link href="/profile#overview" className="nav-link">Overview</Link>
              <Link href="/#pos-ecosystem" className="nav-link">POS Systems</Link>
              <Link href="/#services" className="nav-link">Services</Link>
              <Link href="/portfolio" className="nav-link active">Portfolio</Link>
              <a href="#testimonials" className="nav-link">Testimonials</a>
              <Link href="/profile" className="nav-link">Company Profile</Link>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>
          )}

          {variant === "profile" && (
            <nav className="nav-menu">
              <Link href="/" className="nav-link">&larr; Home</Link>
              <a href="#overview" className="nav-link">Overview</a>
              <a href="#practices" className="nav-link">Practice Areas</a>
              <Link href="/portfolio" className="nav-link">Portfolio Hub</Link>
              <a href="#tech-matrix" className="nav-link">Tech Stack</a>
              <a href="#engagement" className="nav-link">Engagement</a>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>
          )}

          <div className="nav-actions">
            {variant !== "profile" && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hotline-link"
                title={`Direct WhatsApp: ${SITE_CONFIG.phone}`}
              >
                <span className="hotline-dot" />
                <span className="hotline-text">+91&#8209;9212142645</span>
              </a>
            )}

            {variant !== "home" && (
              <a
                href={SITE_CONFIG.pdfProfilePath}
                download="OpenITSolutions_Company_Profile.pdf"
                className="btn btn-secondary btn-sm nav-pdf-btn"
                title="Download Official Company Profile PDF (4 Pages)"
                style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>{variant === "portfolio" ? "Profile PDF" : "Download PDF"}</span>
              </a>
            )}

            {variant === "home" ? (
              <a href="#contact" className="btn btn-primary btn-sm">
                <span>Get Free Quote</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            ) : (
              <a href="#contact" className="btn btn-primary btn-sm">
                Work With Us
              </a>
            )}

            <button
              type="button"
              className="mobile-toggle"
              id="mobileToggle"
              aria-label="Toggle Mobile Navigation"
              onClick={() => setDrawerOpen(true)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer-backdrop${drawerOpen ? " open" : ""}`}
        id="mobileBackdrop"
        onClick={() => setDrawerOpen(false)}
      />
      <aside className={`mobile-drawer${drawerOpen ? " open" : ""}`} id="mobileDrawer">
        <div className="mobile-drawer-header">
          <div className="brand-logo">
            <div className="logo-symbol" style={{ width: 34, height: 34 }}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ width: 18, height: 18 }}
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            {variant === "home" ? (
              <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                {SITE_CONFIG.name}
              </span>
            ) : (
              <div className="brand-text">
                <span className="brand-title" style={{ fontSize: "1.05rem" }}>
                  {SITE_CONFIG.name}
                </span>
                <span className="brand-tld" style={{ fontSize: "0.62rem" }}>
                  {subtitle}
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            className="mobile-close-btn"
            id="mobileDrawerClose"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          >
            &times;
          </button>
        </div>

        <div className="mobile-nav-links">
          {variant === "home" && (
            <>
              <a href="#services" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Services &amp; Capabilities <span>&rsaquo;</span>
              </a>
              <a href="#pos-ecosystem" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Smart POS Systems <span>&rsaquo;</span>
              </a>
              <Link href="/portfolio" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Portfolio &amp; Case Studies <span>&rsaquo;</span>
              </Link>
              <a href="#estimator" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Cost &amp; Timeline Estimator <span>&rsaquo;</span>
              </a>
              <Link href="/profile" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Corporate Profile <span>&rsaquo;</span>
              </Link>
              <a href="#process" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                5-Step Process <span>&rsaquo;</span>
              </a>
              <a href="#tech-stack" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Tech Stack <span>&rsaquo;</span>
              </a>
              <a href="#faq" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Client FAQs <span>&rsaquo;</span>
              </a>
              <a href="#contact" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Contact Us <span>&rsaquo;</span>
              </a>
            </>
          )}

          {variant === "portfolio" && (
            <>
              <Link href="/" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                &larr; Back to Main Site
              </Link>
              <Link href="/profile" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Company Profile <span>&rsaquo;</span>
              </Link>
              <Link
                href="/portfolio"
                className="mobile-nav-link active"
                onClick={() => setDrawerOpen(false)}
              >
                Portfolio Hub <span>&rsaquo;</span>
              </Link>
              <Link href="/#pos-ecosystem" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                POS Systems <span>&rsaquo;</span>
              </Link>
              <Link href="/#services" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Engineering Practices <span>&rsaquo;</span>
              </Link>
              <a href="#testimonials" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Client Reviews <span>&rsaquo;</span>
              </a>
              <a href="#contact" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Contact &amp; Inquiries <span>&rsaquo;</span>
              </a>
            </>
          )}

          {variant === "profile" && (
            <>
              <Link href="/" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                &larr; Back to Main Site
              </Link>
              <a href="#overview" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Company Overview <span>&rsaquo;</span>
              </a>
              <a href="#practices" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Practice Areas <span>&rsaquo;</span>
              </a>
              <Link href="/portfolio" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Portfolio &amp; Case Studies <span>&rsaquo;</span>
              </Link>
              <a href="#tech-matrix" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Technology Matrix <span>&rsaquo;</span>
              </a>
              <a href="#engagement" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Engagement Models <span>&rsaquo;</span>
              </a>
              <a href="#contact" className="mobile-nav-link" onClick={() => setDrawerOpen(false)}>
                Contact &amp; Inquiries <span>&rsaquo;</span>
              </a>
            </>
          )}
        </div>

        {variant === "home" ? (
          <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid var(--border-subtle)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
              <a href={SITE_CONFIG.phoneHref} className="btn btn-secondary btn-sm" style={{ fontSize: "0.78rem" }}>
                📞 Call Now
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-glow btn-sm"
                style={{ fontSize: "0.78rem" }}
              >
                💬 WhatsApp
              </a>
            </div>
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ width: "100%", marginBottom: 12 }}
              onClick={() => setDrawerOpen(false)}
            >
              Request Free Quote
            </a>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", textAlign: "center" }}>
              {SITE_CONFIG.email} &bull; {SITE_CONFIG.phone}
            </p>
          </div>
        ) : (
          <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid var(--border-subtle)" }}>
            <a
              href={SITE_CONFIG.pdfProfilePath}
              download="OpenITSolutions_Company_Profile.pdf"
              className="btn btn-primary btn-sm"
              style={{
                width: "100%",
                marginBottom: 10,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Profile PDF
            </a>
            <a
              href={SITE_CONFIG.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              💬 WhatsApp Consultation
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
