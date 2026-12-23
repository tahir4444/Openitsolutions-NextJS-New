"use client";

import Link from "next/link";
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";
import CookieSettingsButton from "./CookieSettingsButton";

interface FooterProps {
  variant?: "home" | "portfolio" | "profile";
}

export default function Footer({ variant = "home" }: FooterProps) {
  const year = new Date().getFullYear();
  const waUrl = getWhatsAppUrl(
    "Hello Open IT Solutions, I would like to discuss a software project"
  );

  if (variant === "portfolio") {
    return (
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col" style={{ gridColumn: "span 1" }}>
              <Link href="/" className="brand-logo" style={{ marginBottom: 16 }}>
                <div className="logo-mark">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <div className="brand-text">
                  <span className="brand-name">{SITE_CONFIG.name}</span>
                  <span className="brand-tagline">{SITE_CONFIG.tagline}</span>
                </div>
              </Link>
              <p style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: 20 }}>
                Full-cycle software engineering company specializing in enterprise POS systems,
                Magento 2 &amp; WooCommerce e-commerce, reactive web portals, and cross-platform
                mobile apps.
              </p>
              <address style={{ fontStyle: "normal", fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.6 }}>
                <div>{SITE_CONFIG.fullAddress}</div>
                <div style={{ marginTop: 4 }}>
                  GSTIN: {SITE_CONFIG.gstin} &bull; Udyam: {SITE_CONFIG.udyam}
                </div>
                <div style={{ marginTop: 4 }}>
                  Direct Contact:{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    style={{ color: "var(--accent-blue)", fontWeight: 600 }}
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </address>
            </div>

            <div className="footer-col">
              <h4>Navigation</h4>
              <div className="footer-links">
                <Link href="/">Main Website</Link>
                <Link href="/profile">Corporate Profile</Link>
                <Link href="/portfolio">Portfolio Hub</Link>
                <Link href="/#pos-ecosystem">Smart Point of Sale</Link>
                <Link href="/#services">Engineering Services</Link>
                <Link href="/#estimator">Cost Estimator</Link>
              </div>
            </div>

            <div className="footer-col">
              <h4>Key Practices</h4>
              <div className="footer-links">
                <Link href="/#pos-ecosystem">Retail &amp; Restaurant POS</Link>
                <Link href="/#services">Magento 2 Development</Link>
                <Link href="/#services">WordPress &amp; WooCommerce</Link>
                <Link href="/#services">Flutter &amp; React Native</Link>
                <Link href="/#services">Python FastAPI &amp; Node.js</Link>
                <Link href="/#services">Cloud &amp; DevOps Infrastructure</Link>
              </div>
            </div>

            <div className="footer-col">
              <h4>Executive Action</h4>
              <div className="footer-links">
                <span style={{ color: "#64748b", fontSize: "0.86rem", lineHeight: 1.5 }}>
                  Download our complete 4-page capability deck with POS hardware specs &amp;
                  engagement models.
                </span>
                <a
                  href={SITE_CONFIG.pdfProfilePath}
                  download="OpenITSolutions_Company_Profile.pdf"
                  className="btn btn-secondary btn-sm"
                  style={{
                    marginTop: 10,
                    width: "100%",
                    justifyContent: "center",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span>📥 Download Profile (PDF)</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hello Open IT Solutions, I would like to discuss a project"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: 8, width: "100%", justifyContent: "center" }}
                >
                  💬 WhatsApp Chat &rarr;
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              &copy; {year} Open IT Solutions (openitsolutions.in). All rights reserved.
            </div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              <Link href="/">Home</Link>
              <Link href="/profile">Company Profile</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/card">Digital Card</Link>
              <Link href="/privacy-policy">Privacy &amp; DPDP</Link>
              <Link href="/terms">Terms</Link>
              <CookieSettingsButton />
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  if (variant === "profile") {
    return (
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-logo" style={{ marginBottom: 14 }}>
                <div className="brand-text">
                  <span className="brand-title">{SITE_CONFIG.name}</span>
                  <span className="brand-tld">ENGINEERING &amp; POS</span>
                </div>
              </div>
              <p
                style={{
                  fontSize: "0.88rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                  marginBottom: 16,
                }}
              >
                Corporate technical capabilities, enterprise case studies, and engineering
                benchmarks for prospective clients and partners.
              </p>
              <address style={{ fontStyle: "normal", fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                <div>{SITE_CONFIG.fullAddress}</div>
                <div style={{ marginTop: 4 }}>
                  GSTIN: {SITE_CONFIG.gstin} &bull; Udyam: {SITE_CONFIG.udyam}
                </div>
                <div style={{ marginTop: 4 }}>
                  Direct Contact:{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--accent-cyan)" }}>
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </address>
            </div>

            <div>
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/">Main Website</Link>
                </li>
                <li>
                  <Link href="/portfolio">Portfolio Hub</Link>
                </li>
                <li>
                  <a href="#practices">Practice Areas</a>
                </li>
                <li>
                  <a href="#showcase">Delivered Work</a>
                </li>
                <li>
                  <a href="#tech-matrix">Tech Matrix</a>
                </li>
                <li>
                  <a href="#engagement">Engagement Models</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Specialties</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/#pos-ecosystem">Smart Cloud POS</Link>
                </li>
                <li>
                  <Link href="/#services">Custom Web Apps</Link>
                </li>
                <li>
                  <Link href="/#services">Mobile Apps (iOS/Android)</Link>
                </li>
                <li>
                  <Link href="/#services">Headless Commerce</Link>
                </li>
                <li>
                  <Link href="/#estimator">Project Cost Estimator</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Executive Action</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: 14 }}>
                Print or save this profile as a clean PDF proposal for your internal team or
                stakeholders.
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => window.print()}
                style={{ width: "100%", marginBottom: 10 }}
              >
                📄 Print / PDF Profile
              </button>
              <a
                href={SITE_CONFIG.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                style={{ width: "100%" }}
              >
                💬 WhatsApp Chat
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              &copy; {year} Open IT Solutions (openitsolutions.in). All rights reserved.
            </div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              <Link href="/">Home</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/profile">Company Profile</Link>
              <Link href="/privacy-policy">Privacy &amp; DPDP</Link>
              <Link href="/terms">Terms</Link>
              <CookieSettingsButton />
              <Link href="/#contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="logo-symbol" style={{ width: 38, height: 38 }}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ width: 20, height: 20 }}
                >
                  <path d="M7 8L3 12L7 16" stroke="#00f2fe" />
                  <path d="M17 8L21 12L17 16" stroke="#00f2fe" />
                </svg>
              </div>
              <span style={{ fontSize: "1.2rem", fontWeight: 700 }}>{SITE_CONFIG.name}</span>
            </div>

            <p>
              Full-cycle software engineering company specializing in web applications, iOS &amp;
              Android mobile apps, e-commerce storefronts, headless CMS, and smart cloud POS
              systems.
            </p>
          </div>

          <div className="footer-col">
            <h4>Engineering Services</h4>
            <div className="footer-links">
              <Link href="/custom-software">Custom Web Development</Link>
              <Link href="/mobile-app-development">iOS &amp; Android Apps</Link>
              <Link href="/ecommerce-development">E-Commerce Platforms</Link>
              <Link href="/#services">Headless CMS Solutions</Link>
              <Link href="/pos-software">Smart Point of Sale (POS)</Link>
              <Link href="/#services">WhatsApp &amp; AI Automations</Link>
              <Link href="/#services">Cloud &amp; DevOps</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>POS &amp; Architecture</h4>
            <div className="footer-links">
              <Link href="/#pos-ecosystem">Retail Checkout POS</Link>
              <Link href="/#pos-ecosystem">Restaurant Table &amp; KDS</Link>
              <Link href="/#pos-ecosystem">ESC/POS Thermal Printing</Link>
              <Link href="/#pos-ecosystem">Multi-Store Inventory</Link>
              <Link href="/#estimator">Cost &amp; Scope Calculator</Link>
              <Link href="/#tech-stack">Technology Matrix</Link>
              <Link href="/profile" style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>
                Corporate Profile &rarr;
              </Link>
              <Link href="/portfolio" style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>
                Portfolio Hub &amp; Deliveries &rarr;
              </Link>
              <a
                href={SITE_CONFIG.pdfProfilePath}
                download="OpenITSolutions_Company_Profile.pdf"
                style={{
                  color: "#2563eb",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span>📥 Profile PDF (4-Page Deck)</span>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Get in Touch</h4>
            <div className="footer-links">
              <span style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
                Domain: openitsolutions.in
              </span>
              <span style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
                Email:{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--text-primary)" }}>
                  {SITE_CONFIG.email}
                </a>
              </span>
              <span style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
                Mobile/WhatsApp:{" "}
                <a
                  href={SITE_CONFIG.phoneHref}
                  style={{ color: "var(--accent-cyan)", fontWeight: 600 }}
                >
                  {SITE_CONFIG.phone}
                </a>{" "}
                /{" "}
                <a
                  href={SITE_CONFIG.secondaryPhoneHref}
                  style={{ color: "var(--accent-cyan)", fontWeight: 600 }}
                >
                  {SITE_CONFIG.secondaryPhone}
                </a>
              </span>
              <address style={{ fontStyle: "normal", color: "#94a3b8", fontSize: "0.88rem", lineHeight: 1.55 }}>
                <div>Head Office: {SITE_CONFIG.fullAddress}</div>
                <div style={{ marginTop: 4, fontSize: "0.82rem" }}>
                  GSTIN: {SITE_CONFIG.gstin} &bull; Udyam: {SITE_CONFIG.udyam}
                </div>
              </address>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--accent-emerald)",
                  fontWeight: 600,
                  marginTop: 6,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>💬 WhatsApp: {SITE_CONFIG.phone}</span> &rarr;
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; <span id="copyrightYear">{year}</span> Open IT Solutions (openitsolutions.in). All
            rights reserved.
          </div>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/profile">Company Profile</Link>
            <Link href="/card">Digital Card</Link>
            <a href={SITE_CONFIG.pdfProfilePath} target="_blank" rel="noopener noreferrer">
              Profile PDF
            </a>
            <Link href="/privacy-policy">Privacy &amp; DPDP Policy</Link>
            <Link href="/terms">Terms of Engagement</Link>
            <Link href="/terms">IP Guarantee</Link>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
