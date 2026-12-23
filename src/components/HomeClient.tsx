"use client";

import Link from "next/link";
import { useState } from "react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";
import ContactForm, { type ContactPreset } from "./ContactForm";
import CostEstimator, { type EstimateTransferPayload } from "./CostEstimator";
import FaqAccordion from "./FaqAccordion";
import Footer from "./Footer";
import Header from "./Header";
import PosSimulator from "./PosSimulator";
import ServiceModal, { type ServiceKey } from "./ServiceModal";
import { ToastProvider } from "./ToastProvider";

type PortfolioFilter = "all" | "pos" | "web" | "mobile" | "ecommerce";

const CASE_STUDIES = [
  {
    category: "pos" as const,
    bg: "radial-gradient(circle, #1e3a8a, #070b14)",
    badge: "Multi-Store Retail POS",
    stroke: "#00f2fe",
    title: "OmniPOS: 28-Store Retail Chain Ecosystem",
    desc: "Unified offline-capable Point of Sale architecture syncing 28 supermarket outlets to a central cloud inventory. Embedded hardware drivers for Star thermal printers and Honeywell laser scanners.",
    metric: "+320% Checkout Velocity • 0 Seconds Downtime",
    tags: ["SQLite", "React", "Node.js", "ESC/POS"],
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00f2fe" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <path d="M6 15h2v2H6z" />
        <path d="M10 15h2v2h-2z" />
        <path d="M14 15h4v2h-4z" />
      </svg>
    ),
  },
  {
    category: "mobile" as const,
    bg: "radial-gradient(circle, #581c87, #070b14)",
    badge: "iOS & Android App",
    stroke: "#a855f7",
    title: "SwiftLog: Global On-Demand Fleet Logistics",
    desc: "Cross-platform Flutter application featuring real-time driver GPS tracking, offline manifest signatures, instant push dispatching, and background Bluetooth beacon pairing.",
    metric: "120k+ Daily Active Drivers • 4.9 App Store Rating",
    tags: ["Flutter", "Firebase", "BLE", "Google Maps API"],
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    category: "ecommerce" as const,
    bg: "radial-gradient(circle, #831843, #070b14)",
    badge: "Headless Commerce",
    stroke: "#f43f5e",
    title: "VeloxWear: Ultra-Fast Fashion Marketplace",
    desc: "Next.js 14 headless commerce platform integrating Shopify Storefront API, automated multi-currency geolocation, Stripe 1-click checkout, and algorithmic recommendations.",
    metric: "98 Google Lighthouse • +44% Conversion Lift",
    tags: ["Next.js", "Shopify Headless", "Stripe", "Algolia"],
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" strokeWidth="1.5">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    category: "web" as const,
    bg: "radial-gradient(circle, #065f46, #070b14)",
    badge: "Enterprise SaaS Web",
    stroke: "#10b981",
    title: "DataPulse: Real-Time FinTech Telemetry",
    desc: "Multi-tenant financial analytics dashboard processing millions of transactional events per day, with interactive charts, automated PDF reports, and role-based audit logs.",
    metric: "Sub-50ms Query Times on 20M+ Records",
    tags: ["React", "Python FastAPI", "PostgreSQL", "Docker"],
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
];

export default function HomeClient() {
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceKey | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>("all");
  const [contactPreset, setContactPreset] = useState<ContactPreset | null>(null);

  const handleTransferToQuote = (payload: EstimateTransferPayload) => {
    setContactPreset({
      platform: payload.platform,
      subject: payload.subject,
      message: payload.message,
      nonce: Date.now(),
    });
  };

  const waUrl = getWhatsAppUrl(
    "Hello Open IT Solutions, I would like to discuss a software project"
  );

  return (
    <ToastProvider>
      <Header variant="home" onExploreService={setActiveServiceModal} />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <a href="#services" className="hero-pill-badge">
                <span className="badge-dot" />
                <span>Enterprise Engineering &amp; Smart POS Systems</span>
                <span className="pill-arrow">&rarr;</span>
              </a>

              <h1 className="hero-title">
                Custom <span className="highlight">Web, Mobile &amp; POS Software</span> Built for
                Growing Businesses.
              </h1>

              <p className="hero-desc">
                We design and build custom web applications, Android &amp; iOS apps, e-commerce
                storefronts, and offline-ready POS systems with thermal printer &amp; barcode
                integration.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary btn-lg">
                  <span>Start Your Project</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                <Link href="/profile" className="btn btn-secondary btn-lg">
                  <span>View Corporate Profile &rarr;</span>
                </Link>
              </div>

              <div className="hero-proof-bar">
                <div className="proof-item">
                  <span className="proof-val">50+</span>
                  <span className="proof-lbl">Projects</span>
                </div>
                <div className="proof-sep" />
                <div className="proof-item">
                  <span className="proof-val">99.9%</span>
                  <span className="proof-lbl">Uptime Target</span>
                </div>
                <div className="proof-sep" />
                <div className="proof-item">
                  <span className="proof-val">24/7</span>
                  <span className="proof-lbl">Support SLA</span>
                </div>
                <div className="proof-sep" />
                <div className="proof-item">
                  <span className="proof-val">100%</span>
                  <span className="proof-lbl">Code Ownership</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="architecture-showcase-frame">
                <div className="frame-bar">
                  <div className="frame-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="frame-title">openitsolutions.in // enterprise-core</div>
                  <div className="frame-status">
                    <span className="status-dot-pulse" /> Operational
                  </div>
                </div>

                <div className="frame-cards-stack">
                  <div className="arch-card">
                    <div className="arch-icon arch-icon-cyan">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <line x1="8" y1="21" x2="16" y2="21" />
                        <line x1="12" y1="17" x2="12" y2="21" />
                      </svg>
                    </div>
                    <div className="arch-info">
                      <div className="arch-header">
                        <h4>Custom Web &amp; Microservices</h4>
                        <span className="arch-tag">Sub-50ms</span>
                      </div>
                      <p>
                        React 18, Next.js 14, Python FastAPI &amp; Node microservices with
                        multi-tenant RBAC.
                      </p>
                    </div>
                  </div>

                  <div className="arch-card active-arch">
                    <div className="arch-icon arch-icon-purple">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <line x1="2" y1="10" x2="22" y2="10" />
                        <path d="M6 15h2v2H6z" />
                        <path d="M10 15h2v2h-2z" />
                      </svg>
                    </div>
                    <div className="arch-info">
                      <div className="arch-header">
                        <h4>Smart Cloud &amp; Offline POS</h4>
                        <span className="arch-tag hot">Offline Ready</span>
                      </div>
                      <p>
                        Zero-downtime offline transaction engine, SQLite local queues &amp; ESC/POS
                        thermal printing.
                      </p>
                    </div>
                  </div>

                  <div className="arch-card">
                    <div className="arch-icon arch-icon-emerald">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="5" y="2" width="14" height="20" rx="2" />
                        <line x1="12" y1="18" x2="12.01" y2="18" />
                      </svg>
                    </div>
                    <div className="arch-info">
                      <div className="arch-header">
                        <h4>Cross-Platform Mobile Apps</h4>
                        <span className="arch-tag">60 FPS Native</span>
                      </div>
                      <p>
                        Flutter, React Native &amp; native Swift/Kotlin with BLE sensor and
                        background sync.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="frame-footer">
                  <div className="frame-stat">
                    <span className="frame-stat-val">99.99%</span>
                    <span className="frame-stat-lbl">Uptime Target</span>
                  </div>
                  <div className="frame-stat">
                    <span className="frame-stat-val">256-bit</span>
                    <span className="frame-stat-lbl">AES Encryption</span>
                  </div>
                  <div className="frame-stat">
                    <span className="frame-stat-val">ISO/OWASP</span>
                    <span className="frame-stat-lbl">Security Standard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PROJECT COST & TIMELINE ESTIMATOR */}
      <CostEstimator onTransferToQuote={handleTransferToQuote} />

      {/* CORE SERVICES */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-header">
            <div className="badge">Comprehensive Capabilities</div>
            <h2 className="section-title">End-to-End Software Engineering Designed for Scale</h2>
            <p className="section-desc">
              From early product discovery to high-availability cloud deployments, our
              multidisciplinary engineering squads deliver enterprise-grade code across the complete
              modern tech stack.
            </p>
          </div>

          <div className="services-grid">
            {/* 1. Custom Web */}
            <div className="service-card glass-card">
              <div className="service-top">
                <div className="service-icon-wrap">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <h3>Custom Web Development</h3>
                <p>
                  High-performance web apps, SaaS portals, and custom internal tools engineered with
                  responsive reactive interfaces and lightning-fast microservices.
                </p>
                <div className="service-features">
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>React, Next.js, TypeScript &amp; SSR architecture</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Scalable Node.js, Python, &amp; Go backends</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Enterprise RBAC, OAuth2 &amp; multi-tenant DBs</span>
                  </div>
                </div>
                <div className="tech-tags">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Next.js</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">PostgreSQL</span>
                </div>
              </div>
              <div className="service-card-footer">
                <button
                  type="button"
                  className="card-link explore-service-btn"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                  onClick={() => setActiveServiceModal("web")}
                >
                  <span>Explore Architecture</span> &rarr;
                </button>
              </div>
            </div>

            {/* 2. Mobile Apps */}
            <div className="service-card glass-card">
              <div className="service-top">
                <div className="service-icon-wrap purple">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </div>
                <h3>Android &amp; iOS Mobile Apps</h3>
                <p>
                  Native and cross-platform mobile apps engineered for speed, silky-smooth 60fps
                  gesture fluidities, offline persistence, and seamless hardware sensor integration.
                </p>
                <div className="service-features">
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Flutter &amp; React Native cross-platform speed</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Native Swift (iOS) &amp; Kotlin (Android) engineering</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Biometrics, offline SQLite cache &amp; push alerts</span>
                  </div>
                </div>
                <div className="tech-tags">
                  <span className="tech-tag">Flutter</span>
                  <span className="tech-tag">React Native</span>
                  <span className="tech-tag">Swift</span>
                  <span className="tech-tag">Kotlin</span>
                  <span className="tech-tag">Firebase</span>
                </div>
              </div>
              <div className="service-card-footer">
                <button
                  type="button"
                  className="card-link explore-service-btn"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                  onClick={() => setActiveServiceModal("mobile")}
                >
                  <span>Explore Architecture</span> &rarr;
                </button>
              </div>
            </div>

            {/* 3. E-Commerce */}
            <div className="service-card glass-card">
              <div className="service-top">
                <div className="service-icon-wrap pink">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                </div>
                <h3>E-Commerce Development</h3>
                <p>
                  High-converting digital storefronts, enterprise <strong>Magento 2</strong> setups,
                  and customized <strong>WordPress / WooCommerce</strong> platforms engineered for
                  speed, high transaction concurrency, and automated inventory sync.
                </p>
                <div className="service-features">
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>
                      Enterprise Magento 2 (Adobe Commerce) multi-store, B2B &amp; ERP sync
                    </span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>
                      WordPress eCommerce &amp; WooCommerce custom plugins, themes &amp; speed tuning
                    </span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Headless Commerce (Shopify Plus, Next.js 14, Medusa.js)</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>
                      Stripe, PayPal, Apple Pay, Razorpay &amp; automated tax/shipping sync
                    </span>
                  </div>
                </div>
                <div className="tech-tags">
                  <span className="tech-tag">Magento 2</span>
                  <span className="tech-tag">WordPress / WooCommerce</span>
                  <span className="tech-tag">Shopify Plus</span>
                  <span className="tech-tag">Next.js 14</span>
                  <span className="tech-tag">Stripe</span>
                  <span className="tech-tag">Redis</span>
                </div>
              </div>
              <div className="service-card-footer">
                <button
                  type="button"
                  className="card-link explore-service-btn"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                  onClick={() => setActiveServiceModal("ecommerce")}
                >
                  <span>Explore Architecture</span> &rarr;
                </button>
              </div>
            </div>

            {/* 4. CMS */}
            <div className="service-card glass-card">
              <div className="service-top">
                <div className="service-icon-wrap">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <h3>CMS &amp; Headless Engines</h3>
                <p>
                  Put your editorial team in full control with structured headless content
                  platforms, customized WordPress architectures, and global CDN distribution.
                </p>
                <div className="service-features">
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Strapi, Sanity &amp; Payload CMS headless APIs</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Hardened enterprise WordPress &amp; custom Gutenberg blocks</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Multi-language localization &amp; editorial workflows</span>
                  </div>
                </div>
                <div className="tech-tags">
                  <span className="tech-tag">Strapi</span>
                  <span className="tech-tag">Sanity</span>
                  <span className="tech-tag">WordPress</span>
                  <span className="tech-tag">GraphQL</span>
                </div>
              </div>
              <div className="service-card-footer">
                <button
                  type="button"
                  className="card-link explore-service-btn"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                  onClick={() => setActiveServiceModal("cms")}
                >
                  <span>Explore Architecture</span> &rarr;
                </button>
              </div>
            </div>

            {/* 5. POS Systems */}
            <div className="service-card glass-card" style={{ borderColor: "#bae6fd" }}>
              <div className="service-top">
                <div
                  className="service-icon-wrap"
                  style={{ background: "#f0f9ff", borderColor: "var(--accent-cyan)" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                    <path d="M6 15h2v2H6z" />
                    <path d="M10 15h2v2h-2z" />
                    <path d="M14 15h4v2h-4z" />
                  </svg>
                </div>
                <h3>Smart POS Systems</h3>
                <p>
                  Mission-critical Point of Sale solutions built for retail chains and restaurants
                  with 100% offline transaction processing, thermal printing, and multi-store cloud
                  sync.
                </p>
                <div className="service-features">
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>True Offline-First cashier mode with auto-cloud sync</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>ESC/POS thermal printer, cash drawer &amp; scanner APIs</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Android handheld terminal support (Sunmi, PAX)</span>
                  </div>
                </div>
                <div className="tech-tags">
                  <span className="tech-tag">ESC/POS</span>
                  <span className="tech-tag">SQLite</span>
                  <span className="tech-tag">WebSockets</span>
                  <span className="tech-tag">Android POS</span>
                  <span className="tech-tag">Cloud ERP</span>
                </div>
              </div>
              <div className="service-card-footer">
                <a
                  href="#pos-ecosystem"
                  className="card-link"
                  style={{ color: "var(--accent-cyan)", fontWeight: 700 }}
                >
                  <span>View Dedicated POS System</span> &rarr;
                </a>
              </div>
            </div>

            {/* 6. Cloud & DevOps */}
            <div className="service-card glass-card">
              <div className="service-top">
                <div className="service-icon-wrap purple">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                </div>
                <h3>Cloud &amp; DevOps Architecture</h3>
                <p>
                  Hardened cloud deployments, automated CI/CD pipelines, container orchestration,
                  and 24/7 reliability engineering so your software never goes down.
                </p>
                <div className="service-features">
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>AWS, Google Cloud &amp; DigitalOcean infrastructure</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Docker containerization &amp; Kubernetes clusters</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Zero-downtime GitHub Actions deployment workflows</span>
                  </div>
                </div>
                <div className="tech-tags">
                  <span className="tech-tag">AWS</span>
                  <span className="tech-tag">Docker</span>
                  <span className="tech-tag">Kubernetes</span>
                  <span className="tech-tag">CI/CD</span>
                  <span className="tech-tag">Cloudflare</span>
                </div>
              </div>
              <div className="service-card-footer">
                <button
                  type="button"
                  className="card-link explore-service-btn"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                  onClick={() => setActiveServiceModal("cloud")}
                >
                  <span>Explore Architecture</span> &rarr;
                </button>
              </div>
            </div>

            {/* 7. WhatsApp & Workflow Automations */}
            <div className="service-card glass-card">
              <div className="service-top">
                <div className="service-icon-wrap emerald">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </div>
                <h3>WhatsApp &amp; Workflow Automations</h3>
                <p>
                  Official WhatsApp Business API bots, automated PDF GST invoice delivery, CRM
                  webhooks, and AI-driven workflows that run your operations on autopilot.
                </p>
                <div className="service-features">
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>WhatsApp order alerts, OTPs &amp; instant PDF bills</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>AI chatbots for 24/7 booking, support &amp; lead capture</span>
                  </div>
                  <div className="service-feature-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>n8n, Node.js webhooks, CRM &amp; payment sync pipelines</span>
                  </div>
                </div>
                <div className="tech-tags">
                  <span className="tech-tag">WhatsApp API</span>
                  <span className="tech-tag">n8n</span>
                  <span className="tech-tag">Webhooks</span>
                  <span className="tech-tag">AI Bots</span>
                  <span className="tech-tag">Node.js</span>
                </div>
              </div>
              <div className="service-card-footer">
                <button
                  type="button"
                  className="card-link explore-service-btn"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                  onClick={() => setActiveServiceModal("automation")}
                >
                  <span>Explore Automations</span> &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED POS SYSTEMS ECOSYSTEM */}
      <PosSimulator onExploreService={setActiveServiceModal} />

      {/* PORTFOLIO & CASE STUDIES */}
      <section className="section" id="portfolio">
        <div className="container">
          <div className="section-header">
            <div className="badge">Engineered for Success</div>
            <h2 className="section-title">Selected Case Studies &amp; Delivered Systems</h2>
            <p className="section-desc">
              Explore a showcase of mission-critical systems, custom web applications, mobile
              platforms, and POS ecosystems we have engineered for our global clients.
            </p>
          </div>

          <div className="portfolio-filter">
            {(
              [
                ["all", "All Projects"],
                ["pos", "POS Systems"],
                ["web", "Web Applications"],
                ["mobile", "Mobile Apps"],
                ["ecommerce", "E-Commerce"],
              ] as [PortfolioFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`filter-btn${portfolioFilter === key ? " active" : ""}`}
                onClick={() => setPortfolioFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="portfolio-grid">
            {CASE_STUDIES.filter(
              (item) => portfolioFilter === "all" || item.category === portfolioFilter
            ).map((item) => (
              <div key={item.title} className="portfolio-card glass-card">
                <div className="portfolio-thumb">
                  <div className="portfolio-thumb-bg" style={{ background: item.bg }} />
                  <div className="portfolio-badge-float">{item.badge}</div>
                  {item.icon}
                </div>
                <div className="portfolio-info">
                  <h3 className="portfolio-title">{item.title}</h3>
                  <p className="portfolio-desc">{item.desc}</p>
                  <div className="portfolio-metric-banner">{item.metric}</div>
                  <div className="tech-tags">
                    {item.tags.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, textAlign: "center" }}>
            <Link
              href="/portfolio"
              className="btn btn-primary btn-lg"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <span>Explore All 8 Enterprise Case Studies &amp; Architectural Blueprints &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK MATRIX */}
      <section
        className="section"
        id="tech-stack"
        style={{
          background: "#ffffff",
          borderTop: "1px solid var(--border-subtle)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div className="container">
          <div className="section-header">
            <div className="badge">Modern Engineering Standards</div>
            <h2 className="section-title">Tested, Scalable &amp; Battle-Proven Technologies</h2>
            <p className="section-desc">
              We do not gamble with your infrastructure. We engineer strictly using stable, modern,
              industry-standard languages, frameworks, and hardware communication protocols.
            </p>
          </div>

          <div className="tech-matrix">
            <div className="tech-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00f2fe" strokeWidth="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
              <span className="tech-name">React &amp; Next.js</span>
              <span className="tech-cat">Frontend &amp; SSR</span>
            </div>

            <div className="tech-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                <rect x="5" y="2" width="14" height="20" rx="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
              <span className="tech-name">Flutter &amp; Native</span>
              <span className="tech-cat">iOS &amp; Android</span>
            </div>

            <div className="tech-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
              </svg>
              <span className="tech-name">Node.js &amp; Express</span>
              <span className="tech-cat">High-Speed API</span>
            </div>

            <div className="tech-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
              <span className="tech-name">Python &amp; FastAPI</span>
              <span className="tech-cat">Microservices &amp; AI</span>
            </div>

            <div className="tech-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
              <span className="tech-name">ESC/POS &amp; Thermal</span>
              <span className="tech-cat">POS Hardware</span>
            </div>

            <div className="tech-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
              </svg>
              <span className="tech-name">PostgreSQL &amp; Redis</span>
              <span className="tech-cat">Databases &amp; Cache</span>
            </div>

            <div className="tech-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00f2fe" strokeWidth="2">
                <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
              </svg>
              <span className="tech-name">Docker &amp; AWS</span>
              <span className="tech-cat">Cloud &amp; DevOps</span>
            </div>

            <div className="tech-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
              <span className="tech-name">Stripe &amp; Terminals</span>
              <span className="tech-cat">Payment Rails</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5-STAGE AGILE DEVELOPMENT LIFECYCLE */}
      <section className="section" id="process">
        <div className="container">
          <div className="section-header">
            <div className="badge">Predictable Delivery</div>
            <h2 className="section-title">Our 5-Stage Engineering Lifecycle</h2>
            <p className="section-desc">
              We follow a rigorous, transparent agile development framework that guarantees on-time
              delivery, zero architectural surprises, and clean, maintainable code.
            </p>
          </div>

          <div className="process-timeline">
            <div className="process-card">
              <div className="process-step-bubble">01</div>
              <h3 className="process-title">Discovery &amp; Architecture</h3>
              <p className="process-desc">
                Deep technical requirement analysis, database schema modeling, user story definition,
                and milestone scoping.
              </p>
            </div>
            <div className="process-card">
              <div className="process-step-bubble">02</div>
              <h3 className="process-title">UI/UX &amp; Interactive Specs</h3>
              <p className="process-desc">
                High-fidelity Figma prototypes, clickable design tokens, cashier ergonomics (for
                POS), and design system sign-off.
              </p>
            </div>
            <div className="process-card">
              <div className="process-step-bubble">03</div>
              <h3 className="process-title">Agile Sprint Engineering</h3>
              <p className="process-desc">
                Two-week development sprints with continuous git commits, staging URL demos, code
                reviews, and live milestone updates.
              </p>
            </div>
            <div className="process-card">
              <div className="process-step-bubble">04</div>
              <h3 className="process-title">QA &amp; Hardware Testing</h3>
              <p className="process-desc">
                Stress testing, simulated offline drops, thermal printer command audits,
                vulnerability scans, and cross-device testing.
              </p>
            </div>
            <div className="process-card">
              <div className="process-step-bubble">05</div>
              <h3 className="process-title">Launch, IP &amp; SLA Support</h3>
              <p className="process-desc">
                Production cloud cutover, App Store/Play Store publication, 100% source code IP
                transfer, and 24/7 emergency support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}
      <section
        className="section"
        id="testimonials"
        style={{
          background: "#f8fafc",
          borderTop: "1px solid var(--border-subtle)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div className="container">
          <div className="section-header">
            <div className="badge">Verified Client Outcomes</div>
            <h2 className="section-title">
              Trusted by Retail Chains, Startups &amp; Global Enterprises
            </h2>
            <p className="section-desc">
              Verifiable reviews from retail operations directors, enterprise founders, and
              engineering leadership who rely on Open IT Solutions for production software.
            </p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div>
                <div className="testimonial-top-row">
                  <span className="testimonial-verified-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Verified POS Deployment
                  </span>
                  <div className="stars-rating">★★★★★</div>
                </div>
                <div className="testimonial-kpi-pill">
                  ⚡ +320% Checkout Velocity • 0s Downtime in 14 Months
                </div>
                <p className="testimonial-text">
                  Our 28 grocery supermarkets across Delhi-NCR faced crippling cashier bottlenecks
                  during peak evening hours whenever local broadband flickered. Open IT Solutions
                  engineered a local SQLite offline-first POS that operates seamlessly without
                  internet. Cashiers scan at sub-30ms speeds with automated ESC/POS thermal printing
                  on our Sunmi terminals. We have logged zero seconds of billing downtime in over a
                  year.
                </p>
              </div>
              <div className="client-meta">
                <div className="client-avatar">RK</div>
                <div className="client-info">
                  <h5>Rajesh Kumar</h5>
                  <span className="client-role">VP of Retail Operations, Apex Mart</span>
                  <span className="client-location">📍 Delhi-NCR, India (28 Stores)</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div>
                <div className="testimonial-top-row">
                  <span className="testimonial-verified-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Verified Magento 2 &amp; WooCommerce
                  </span>
                  <div className="stars-rating">★★★★★</div>
                </div>
                <div className="testimonial-kpi-pill">
                  🚀 4.2x Mobile B2B Re-orders • Sub-200ms Search on 40k+ SKUs
                </div>
                <p className="testimonial-text">
                  Managing 40,000+ industrial SKUs and 5,000 verified wholesale buyers with tier
                  pricing and GST invoice automation was choking our old platform. Open IT Solutions
                  re-architected our Magento 2 catalog with Elasticsearch, custom Redis caching, and
                  real-time ERP inventory sync. Mobile wholesale orders grew 4.2x in the first
                  quarter, and search queries return instantaneously.
                </p>
              </div>
              <div className="client-meta">
                <div className="client-avatar avatar-amber">VS</div>
                <div className="client-info">
                  <h5>Vikramaditya Singhania</h5>
                  <span className="client-role">Director of Digital Commerce, Apex Wholesale</span>
                  <span className="client-location">📍 Mumbai &amp; Dubai</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div>
                <div className="testimonial-top-row">
                  <span className="testimonial-verified-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Verified Mobile Flutter App
                  </span>
                  <div className="stars-rating">★★★★★</div>
                </div>
                <div className="testimonial-kpi-pill">
                  📱 120,000+ Daily Drivers • 99.98% Crash-Free Stability
                </div>
                <p className="testimonial-text">
                  Building a high-throughput driver dispatch app with background GPS geofencing, BLE
                  barcode scanning in low-signal basements, and offline digital proof-of-delivery
                  was a high-stakes challenge. Open IT Solutions delivered our Flutter application
                  ahead of schedule. It maintains a 99.98% crash-free rate across 120,000+ daily
                  active couriers on iOS and Android.
                </p>
              </div>
              <div className="client-meta">
                <div className="client-avatar avatar-indigo">MS</div>
                <div className="client-info">
                  <h5>Marcus Sterling</h5>
                  <span className="client-role">Chief Technology Officer, SwiftLog Global</span>
                  <span className="client-location">📍 Chicago, IL, USA</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link
              href="/portfolio#testimonials"
              className="btn btn-secondary"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <span>Explore All Verified Client Reviews &amp; Case Studies</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="section" id="faq">
        <div className="container">
          <div className="section-header">
            <div className="badge">Technical &amp; Commercial FAQs</div>
            <h2 className="section-title">Everything You Need to Know Before Launching</h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* CONSULTATION & PROJECT INQUIRY FORM */}
      <section className="section" id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-card">
              <div className="badge" style={{ marginBottom: 12 }}>
                Let&apos;s Build Together
              </div>
              <h2 className="contact-info-title">
                Speak Directly with a Senior Solutions Architect
              </h2>
              <p className="contact-info-desc">
                Tell us about your technical roadmap. We provide confidential architectural
                feasibility assessments, ballpark estimates, and milestone plans within 24 hours.
              </p>

              <div className="contact-channel-list">
                <div className="contact-channel">
                  <div className="channel-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div className="channel-content">
                    <span>Direct Technical Inquiry</span>
                    <h6>
                      <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "inherit" }}>
                        {SITE_CONFIG.email}
                      </a>
                    </h6>
                  </div>
                </div>

                <div className="contact-channel">
                  <div className="channel-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="channel-content">
                    <span>Fast Hotline &amp; WhatsApp</span>
                    <h6>
                      <a href={SITE_CONFIG.phoneHref} style={{ color: "inherit" }}>
                        {SITE_CONFIG.phone}
                      </a>{" "}
                      /{" "}
                      <a href={SITE_CONFIG.secondaryPhoneHref} style={{ color: "inherit" }}>
                        {SITE_CONFIG.secondaryPhone}
                      </a>{" "}
                      &bull;{" "}
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "var(--accent-emerald)",
                          textDecoration: "underline",
                          fontSize: "0.85rem",
                        }}
                      >
                        WhatsApp Chat
                      </a>
                    </h6>
                  </div>
                </div>

                <div className="contact-channel">
                  <div className="channel-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div className="channel-content">
                    <span>Working Response SLA</span>
                    <h6>{SITE_CONFIG.operatingHours}</h6>
                  </div>
                </div>
              </div>

              <div className="nda-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <div>
                  <strong>Strict NDA &amp; Privacy Protection:</strong> Your ideas and technical
                  designs remain 100% confidential.
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <ContactForm
                key={contactPreset?.nonce ?? 0}
                variant="home"
                preset={contactPreset}
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <ServiceModal
        serviceKey={activeServiceModal}
        onClose={() => setActiveServiceModal(null)}
      />
    </ToastProvider>
  );
}
