"use client";

import Link from "next/link";
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";
import ContactForm from "./ContactForm";
import Footer from "./Footer";
import Header from "./Header";
import { ToastProvider } from "./ToastProvider";

export default function ProfileClient() {
  const waProfileUrl = getWhatsAppUrl(
    "Hello Open IT Solutions, we reviewed your Company Profile and would like to discuss a project"
  );
  const waHotlineUrl = getWhatsAppUrl(
    "Hello Open IT Solutions, I would like to discuss an engineering project"
  );

  return (
    <ToastProvider>
      <Header variant="profile" />

      <main>
        {/* EXECUTIVE HERO */}
        <section className="profile-hero" id="overview">
          <div className="container">
            <div className="profile-badge-row">
              <span className="profile-pill">
                <span className="status-dot" /> Corporate Capability Profile
              </span>
              <span className="profile-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                ISO &amp; OWASP Compliant
              </span>
              <span className="profile-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                99.99% Production SLA
              </span>
            </div>

            <h1 className="hero-title" style={{ maxWidth: 900, marginBottom: 20 }}>
              High-Velocity Software Engineering,{" "}
              <span className="gradient-text">Enterprise Web &amp; Smart POS</span> Systems.
            </h1>

            <p
              className="hero-subtitle"
              style={{
                maxWidth: 800,
                fontSize: "1.15rem",
                lineHeight: 1.7,
                color: "var(--text-secondary)",
              }}
            >
              Open IT Solutions is a full-cycle software engineering practice based in India,
              delivering mission-critical applications to global enterprises, fintech startups,
              retail chains, and scale-ups. We combine cutting-edge web/mobile engineering with
              hardened offline-first POS hardware integrations.
            </p>

            <div className="profile-actions-bar no-print">
              <a
                href={SITE_CONFIG.pdfProfilePath}
                download="OpenITSolutions_Company_Profile.pdf"
                className="btn btn-primary"
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download Company Profile (PDF)</span>
              </a>

              <a
                href={SITE_CONFIG.pdfProfilePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span>Preview in Browser</span>
              </a>

              <a
                href={waProfileUrl}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                WhatsApp Scoping
              </a>
            </div>

            <div className="profile-stats-grid">
              <div className="profile-stat-box">
                <div className="profile-stat-num">50+</div>
                <div className="profile-stat-label">Enterprise Deliveries</div>
              </div>
              <div className="profile-stat-box">
                <div className="profile-stat-num">99.99%</div>
                <div className="profile-stat-label">Production SLA Uptime</div>
              </div>
              <div className="profile-stat-box">
                <div className="profile-stat-num">&lt; 15ms</div>
                <div className="profile-stat-label">Response Time Benchmark</div>
              </div>
              <div className="profile-stat-box">
                <div className="profile-stat-num">100%</div>
                <div className="profile-stat-label">IP &amp; Code Ownership Transfer</div>
              </div>
            </div>
          </div>
        </section>

        {/* EXECUTIVE SUMMARY */}
        <section className="section" style={{ paddingTop: 40, paddingBottom: 40 }}>
          <div className="container">
            <div
              className="glass-card about-intro-card"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="about-overview-grid">
                <div>
                  <div className="badge" style={{ marginBottom: 12 }}>
                    About Open IT Solutions
                  </div>
                  <h2
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.8rem",
                      marginBottom: 16,
                      color: "#0f172a",
                    }}
                  >
                    Engineered for High Uptime, Clean Code &amp; Tangible ROI
                  </h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>
                    Founded with a conviction that modern software must be both aesthetically
                    exceptional and architecturally resilient, Open IT Solutions provides
                    end-to-end digital transformation services. We bridge the gap between heavy
                    enterprise backend infrastructure and intuitive user experiences.
                  </p>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
                    Our multidisciplinary squads encompass principal software architects, mobile
                    engineers, POS firmware &amp; hardware specialists, UI/UX designers, and DevOps
                    practitioners. Every engagement operates under transparent agile milestones,
                    daily syncs, and comprehensive documentation.
                  </p>
                </div>

                <div
                  style={{
                    background: "#f8fafc",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-md)",
                    padding: 24,
                  }}
                >
                  <h4
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.1rem",
                      color: "var(--accent-cyan)",
                      marginBottom: 16,
                    }}
                  >
                    Corporate Credentials
                  </h4>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                      fontSize: "0.88rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <li>
                      <strong>Entity:</strong> {SITE_CONFIG.name}
                    </li>
                    <li>
                      <strong>Headquarters:</strong> {SITE_CONFIG.location} (Serving Global Clients)
                    </li>
                    <li>
                      <strong>Primary Email:</strong> {SITE_CONFIG.email}
                    </li>
                    <li>
                      <strong>Hotline:</strong> {SITE_CONFIG.phone}
                    </li>
                    <li>
                      <strong>Domain:</strong> openitsolutions.in
                    </li>
                    <li>
                      <strong>Standard Hours:</strong> Mon – Sat | 9:00 AM – 8:00 PM IST
                    </li>
                    <li>
                      <strong>Engagement:</strong> Mutual NDA &amp; Full IP Transfer
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE PRACTICE AREAS */}
        <section className="section" id="practices">
          <div className="container">
            <div className="section-header">
              <div className="badge">Core Competencies</div>
              <h2 className="section-title">Specialized Engineering Practices</h2>
              <p className="section-desc">
                We don&apos;t practice generic dev work. Our squads maintain deep specialization
                across six high-value technology vectors.
              </p>
            </div>

            <div className="practice-grid">
              <div className="practice-card">
                <div className="practice-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                    <path d="M6 15h2v2H6z" />
                    <path d="M10 15h2v2h-2z" />
                    <path d="M14 15h4v2h-4z" />
                  </svg>
                </div>
                <h3 className="practice-title">Smart Cloud &amp; Offline POS</h3>
                <p className="practice-desc">
                  Hardware-integrated point-of-sale platforms capable of continuous offline checkout,
                  local SQLite queues, and automatic cloud reconciliation upon reconnection.
                </p>
                <ul className="practice-features">
                  <li>ESC/POS Thermal Printing (80mm / 58mm)</li>
                  <li>1D &amp; 2D Barcode Scanner integration</li>
                  <li>Kitchen Display Systems (KDS) &amp; Floor Plans</li>
                  <li>Multi-store inventory synchronization</li>
                </ul>
              </div>

              <div className="practice-card">
                <div className="practice-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <h3 className="practice-title">Custom Web Applications</h3>
                <p className="practice-desc">
                  High-throughput single-page and server-rendered web applications built with modern
                  frameworks, microservice architectures, and robust security policies.
                </p>
                <ul className="practice-features">
                  <li>React, Next.js 14, TypeScript frontends</li>
                  <li>Python FastAPI &amp; Node.js microservices</li>
                  <li>Multi-tenant RBAC &amp; audit trails</li>
                  <li>High concurrency PostgreSQL / Redis backends</li>
                </ul>
              </div>

              <div className="practice-card">
                <div className="practice-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </div>
                <h3 className="practice-title">iOS &amp; Android Engineering</h3>
                <p className="practice-desc">
                  Cross-platform velocity via Flutter and React Native, paired with native Swift
                  &amp; Kotlin modules for direct hardware interaction and background processing.
                </p>
                <ul className="practice-features">
                  <li>Offline-first local caching &amp; background sync</li>
                  <li>Bluetooth Low Energy (BLE) &amp; beacon pairing</li>
                  <li>Real-time geolocation &amp; driver dispatching</li>
                  <li>App Store &amp; Play Store publication compliance</li>
                </ul>
              </div>

              <div className="practice-card">
                <div className="practice-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                </div>
                <h3 className="practice-title">
                  E-Commerce (Magento 2 &amp; WordPress / WooCommerce)
                </h3>
                <p className="practice-desc">
                  High-concurrency digital storefronts and B2B wholesale portals engineered on
                  Magento 2, WordPress WooCommerce, and ultra-fast headless architectures.
                </p>
                <ul className="practice-features">
                  <li>Enterprise Magento 2 (Adobe Commerce) multi-store &amp; B2B wholesale</li>
                  <li>WordPress &amp; WooCommerce custom plugins, themes &amp; checkout speed</li>
                  <li>Headless storefronts (Next.js 14, Shopify Plus, Medusa.js)</li>
                  <li>Multi-currency payment gateways (Stripe, PayPal, Razorpay, Apple Pay)</li>
                </ul>
              </div>

              <div className="practice-card">
                <div className="practice-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                </div>
                <h3 className="practice-title">Enterprise Cloud &amp; DevOps</h3>
                <p className="practice-desc">
                  Resilient cloud infrastructure with automated CI/CD pipelines, containerization,
                  edge CDN routing, and pro-active security hardening.
                </p>
                <ul className="practice-features">
                  <li>Docker &amp; Kubernetes container orchestration</li>
                  <li>GitHub Actions automated deploy workflows</li>
                  <li>Cloudflare DDoS mitigation &amp; WAF protection</li>
                  <li>Zero-downtime rolling update deployments</li>
                </ul>
              </div>

              <div className="practice-card">
                <div className="practice-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <h3 className="practice-title">API &amp; Legacy Modernization</h3>
                <p className="practice-desc">
                  Connecting disparate ERP, CRM, legacy accounting systems, and third-party SaaS
                  platforms through clean REST, GraphQL, and webhook protocols.
                </p>
                <ul className="practice-features">
                  <li>High-throughput API gateway development</li>
                  <li>Webhook orchestration with retry mechanisms</li>
                  <li>Tally, SAP, and custom ERP connectors</li>
                  <li>OpenAPI / Swagger interactive documentation</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* DELIVERED WORK SHOWCASE */}
        <section
          className="section"
          id="showcase"
          style={{
            background: "#ffffff",
            borderTop: "1px solid var(--border-subtle)",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div className="container">
            <div className="section-header">
              <div className="badge">Proven Track Record</div>
              <h2 className="section-title">Selected Case Studies &amp; Delivered Systems</h2>
              <p className="section-desc">
                Examine deep-dive examples of production software engineered, launched, and scaled
                by our firm.
              </p>
            </div>

            <div className="profile-showcase-grid">
              <div className="showcase-card">
                <div className="showcase-header">
                  <span className="showcase-badge badge-pos">Flagship POS</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Retail Enterprise
                  </span>
                </div>
                <h3 className="showcase-title">OmniPOS: 28-Store Supermarket &amp; Retail Chain</h3>
                <p className="showcase-desc">
                  <strong>Challenge:</strong> Client experienced revenue loss due to internet drops
                  in remote retail outlets, causing checkout registers to freeze and customer queues
                  to stall.
                  <br />
                  <br />
                  <strong>Engineered Solution:</strong> We designed an offline-first hybrid POS with
                  embedded SQLite local registers. Transactions continue uninterrupted during
                  outages. When internet returns, transactions automatically flush to the central
                  cloud database with cryptographic idempotency.
                </p>
                <div className="showcase-metrics">
                  Key Results: +320% checkout velocity &bull; Zero downtime across 28 branches &bull;
                  $140k saved in lost transactions
                </div>
                <div className="showcase-tech">
                  <span className="tech-tag">SQLite</span>
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">ESC/POS</span>
                  <span className="tech-tag">Star Thermal Printers</span>
                </div>
              </div>

              <div className="showcase-card">
                <div className="showcase-header">
                  <span className="showcase-badge badge-mobile">Mobile Platform</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Logistics &amp; Fleet
                  </span>
                </div>
                <h3 className="showcase-title">
                  SwiftLog: On-Demand Fleet Logistics &amp; Dispatch
                </h3>
                <p className="showcase-desc">
                  <strong>Challenge:</strong> Dispatching thousands of couriers manually led to
                  delayed deliveries, missing proof-of-delivery (POD) paperwork, and poor GPS
                  accuracy in dense urban areas.
                  <br />
                  <br />
                  <strong>Engineered Solution:</strong> We engineered a high-velocity Flutter
                  application with background GPS geofencing, Bluetooth beacon parcel scanning,
                  offline digital signature capture, and automated push notification dispatching.
                </p>
                <div className="showcase-metrics">
                  Key Results: 120,000+ daily active drivers &bull; 4.9 App Store rating &bull; -38%
                  average delivery turnaround time
                </div>
                <div className="showcase-tech">
                  <span className="tech-tag">Flutter</span>
                  <span className="tech-tag">Firebase</span>
                  <span className="tech-tag">BLE</span>
                  <span className="tech-tag">Google Maps API</span>
                  <span className="tech-tag">PostgreSQL</span>
                </div>
              </div>

              <div className="showcase-card">
                <div className="showcase-header">
                  <span className="showcase-badge badge-web">Enterprise Web</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    FinTech SaaS
                  </span>
                </div>
                <h3 className="showcase-title">DataPulse: Real-Time Financial Telemetry Portal</h3>
                <p className="showcase-desc">
                  <strong>Challenge:</strong> Enterprise treasury teams needed immediate visibility
                  into global liquidity and transaction settlement flows without waiting for
                  overnight batch reports.
                  <br />
                  <br />
                  <strong>Engineered Solution:</strong> Built a reactive dashboard backed by Python
                  FastAPI and Redis pub/sub streaming. Aggregates millions of transactional ledger
                  events with sub-50ms query response times and granular role-based access control.
                </p>
                <div className="showcase-metrics">
                  Key Results: Sub-50ms query latency on 20M+ records &bull; SOC2 ready audit
                  trails &bull; 100% automated PDF compliance exports
                </div>
                <div className="showcase-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">FastAPI</span>
                  <span className="tech-tag">PostgreSQL</span>
                  <span className="tech-tag">Redis</span>
                  <span className="tech-tag">Docker</span>
                </div>
              </div>

              <div className="showcase-card">
                <div className="showcase-header">
                  <span className="showcase-badge badge-ecommerce">Headless Commerce</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    E-Commerce
                  </span>
                </div>
                <h3 className="showcase-title">VeloxWear: Next.js 14 Ultra-Fast Storefront</h3>
                <p className="showcase-desc">
                  <strong>Challenge:</strong> Standard monolithic storefront had an 8-second mobile
                  page load time, driving shopping cart abandonment above 74% on social media
                  traffic campaigns.
                  <br />
                  <br />
                  <strong>Engineered Solution:</strong> Rebuilt the front end using Next.js 14 App
                  Router, ISR (Incremental Static Regeneration), Shopify Storefront API, and
                  localized Stripe checkout with zero layout shifts.
                </p>
                <div className="showcase-metrics">
                  Key Results: 98 Google Lighthouse mobile score &bull; +44% conversion lift &bull;
                  0.6s time-to-first-byte globally
                </div>
                <div className="showcase-tech">
                  <span className="tech-tag">Next.js 14</span>
                  <span className="tech-tag">Shopify Storefront</span>
                  <span className="tech-tag">Stripe</span>
                  <span className="tech-tag">TailwindCSS</span>
                  <span className="tech-tag">Algolia</span>
                </div>
              </div>

              <div className="showcase-card">
                <div className="showcase-header">
                  <span className="showcase-badge badge-web">Healthcare Portal</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Telemedicine
                  </span>
                </div>
                <h3 className="showcase-title">MedConnect: HIPAA-Grade Patient &amp; EHR System</h3>
                <p className="showcase-desc">
                  <strong>Challenge:</strong> Multi-specialty clinic network needed a secure,
                  cross-device telemedicine portal with end-to-end encrypted video consultations
                  and automated prescription generation.
                  <br />
                  <br />
                  <strong>Engineered Solution:</strong> Developed a WebRTC-based video consultation
                  pipeline with 256-bit AES database encryption, multi-factor doctor authentication,
                  and seamless digital prescription dispatch via WhatsApp/SMS.
                </p>
                <div className="showcase-metrics">
                  Key Results: 45,000+ patient visits conducted &bull; Zero security breaches &bull;
                  99.98% video call connection success
                </div>
                <div className="showcase-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">WebRTC</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">AES-256</span>
                  <span className="tech-tag">Twilio</span>
                </div>
              </div>

              <div className="showcase-card">
                <div className="showcase-header">
                  <span className="showcase-badge badge-pos">Hospitality POS</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Restaurant Tech
                  </span>
                </div>
                <h3 className="showcase-title">RestoFlow: Multi-Kitchen Restaurant POS &amp; KDS</h3>
                <p className="showcase-desc">
                  <strong>Challenge:</strong> High-volume dining venue suffered order mix-ups
                  between the cocktail bar and two distinct kitchen preparation lines during peak
                  rush hours.
                  <br />
                  <br />
                  <strong>Engineered Solution:</strong> Built a touch-optimized POS terminal with
                  visual table maps, mobile waitstaff ordering, and smart Kitchen Display System
                  (KDS) routing orders automatically to specific thermal ticket printers.
                </p>
                <div className="showcase-metrics">
                  Key Results: -45% ticket preparation errors &bull; +28% table turnover rate &bull;
                  Real-time beverage inventory tracking
                </div>
                <div className="showcase-tech">
                  <span className="tech-tag">Electron</span>
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">WebSockets</span>
                  <span className="tech-tag">ESC/POS</span>
                  <span className="tech-tag">Sunmi Android</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 36, textAlign: "center" }}>
              <Link
                href="/portfolio"
                className="btn btn-primary"
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <span>Explore All 8 Projects on the Portfolio Hub &rarr;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* TECHNOLOGY MATRIX */}
        <section className="section" id="tech-matrix">
          <div className="container">
            <div className="section-header">
              <div className="badge">Modern Engineering</div>
              <h2 className="section-title">Tested, Stable &amp; Industry-Standard Technologies</h2>
              <p className="section-desc">
                We select production-grade technologies backed by vibrant ecosystems, long-term
                support (LTS), and enterprise reliability.
              </p>
            </div>

            <div className="practice-grid">
              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--accent-cyan)",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  Frontend Engineering
                </h4>
                <div className="tech-tags">
                  <span className="tech-tag">React 18</span>
                  <span className="tech-tag">Next.js 14</span>
                  <span className="tech-tag">TypeScript</span>
                  <span className="tech-tag">Vue.js</span>
                  <span className="tech-tag">Vanilla ES6+</span>
                  <span className="tech-tag">HTML5 / Modern CSS</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--accent-blue)",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  Backend &amp; Microservices
                </h4>
                <div className="tech-tags">
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">Python FastAPI</span>
                  <span className="tech-tag">PHP 8.3 / Laravel</span>
                  <span className="tech-tag">Go (Golang)</span>
                  <span className="tech-tag">REST &amp; GraphQL</span>
                  <span className="tech-tag">WebSockets</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "#e11d48",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  E-Commerce Platforms
                </h4>
                <div className="tech-tags">
                  <span
                    className="tech-tag"
                    style={{
                      background: "rgba(225, 29, 72, 0.1)",
                      borderColor: "rgba(225, 29, 72, 0.3)",
                      color: "#e11d48",
                      fontWeight: 600,
                    }}
                  >
                    Magento 2
                  </span>
                  <span
                    className="tech-tag"
                    style={{
                      background: "rgba(225, 29, 72, 0.1)",
                      borderColor: "rgba(225, 29, 72, 0.3)",
                      color: "#e11d48",
                      fontWeight: 600,
                    }}
                  >
                    WordPress / WooCommerce
                  </span>
                  <span className="tech-tag">Shopify Plus</span>
                  <span className="tech-tag">Next.js Commerce</span>
                  <span className="tech-tag">Medusa.js</span>
                  <span className="tech-tag">Stripe / Razorpay</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "#4f46e5",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  Mobile Applications
                </h4>
                <div className="tech-tags">
                  <span className="tech-tag">Flutter</span>
                  <span className="tech-tag">React Native</span>
                  <span className="tech-tag">Native Swift (iOS)</span>
                  <span className="tech-tag">Kotlin (Android)</span>
                  <span className="tech-tag">SQLite Offline</span>
                  <span className="tech-tag">BLE / Beacons</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--accent-emerald)",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  Databases &amp; Storage
                </h4>
                <div className="tech-tags">
                  <span className="tech-tag">PostgreSQL</span>
                  <span className="tech-tag">MySQL / MariaDB</span>
                  <span className="tech-tag">Redis Caching</span>
                  <span className="tech-tag">MongoDB</span>
                  <span className="tech-tag">SQLite Hybrid</span>
                  <span className="tech-tag">Firebase Firestore</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--accent-pink)",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  POS Hardware Protocols
                </h4>
                <div className="tech-tags">
                  <span className="tech-tag">ESC/POS Thermal</span>
                  <span className="tech-tag">Sunmi POS Handhelds</span>
                  <span className="tech-tag">PAX &amp; Clover Terminals</span>
                  <span className="tech-tag">Honeywell Scanners</span>
                  <span className="tech-tag">RJ11 Cash Drawers</span>
                  <span className="tech-tag">RS232 Weight Scales</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--accent-amber)",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  Cloud &amp; DevOps
                </h4>
                <div className="tech-tags">
                  <span className="tech-tag">Docker Containers</span>
                  <span className="tech-tag">Kubernetes</span>
                  <span className="tech-tag">AWS &amp; Google Cloud</span>
                  <span className="tech-tag">GitHub Actions CI/CD</span>
                  <span className="tech-tag">Cloudflare WAF</span>
                  <span className="tech-tag">Linux / Nginx / Apache</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "#0891b2",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  Headless &amp; Enterprise CMS
                </h4>
                <div className="tech-tags">
                  <span className="tech-tag">WordPress CMS</span>
                  <span className="tech-tag">Strapi Headless</span>
                  <span className="tech-tag">Sanity.io</span>
                  <span className="tech-tag">Payload CMS</span>
                  <span className="tech-tag">GraphQL Content API</span>
                  <span className="tech-tag">Multi-Language (i18n)</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "#7c3aed",
                    marginBottom: 14,
                    fontSize: "1.1rem",
                  }}
                >
                  API Architecture &amp; Security
                </h4>
                <div className="tech-tags">
                  <span className="tech-tag">REST &amp; OpenAPI</span>
                  <span className="tech-tag">OAuth2 &amp; JWT</span>
                  <span className="tech-tag">OWASP Hardening</span>
                  <span className="tech-tag">256-bit AES Encryption</span>
                  <span className="tech-tag">WebSockets Telemetry</span>
                  <span className="tech-tag">Rate Limiting</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ENGAGEMENT MODELS */}
        <section
          className="section"
          id="engagement"
          style={{
            background: "#ffffff",
            borderTop: "1px solid var(--border-subtle)",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div className="container">
            <div className="section-header">
              <div className="badge">Commercial Transparency</div>
              <h2 className="section-title">Flexible Engagement Models</h2>
              <p className="section-desc">
                We adapt our working framework to your business maturity, whether you need turnkey
                project delivery or dedicated technical staff.
              </p>
            </div>

            <div className="engagement-grid">
              <div className="engagement-card">
                <h3 className="engagement-title">Fixed-Scope Milestone Delivery</h3>
                <p className="engagement-desc">
                  Ideal for well-defined web apps, MVP builds, or POS rollouts. We agree on explicit
                  specifications, fixed cost, and committed milestone dates.
                </p>
                <ul className="practice-features">
                  <li>Deterministic project budget</li>
                  <li>Defined Sprint roadmap &amp; deliverables</li>
                  <li>Milestone-based stage payments</li>
                  <li>30-day post-launch warranty included</li>
                </ul>
              </div>

              <div className="engagement-card featured">
                <div
                  style={{
                    position: "absolute",
                    top: -12,
                    right: 20,
                    background: "var(--accent-cyan)",
                    color: "#ffffff",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    padding: "2px 10px",
                    borderRadius: 9999,
                  }}
                >
                  MOST POPULAR
                </div>
                <h3 className="engagement-title">Dedicated Engineering Squad</h3>
                <p className="engagement-desc">
                  A bespoke team of senior full-stack developers, mobile engineers, and a project
                  manager working exclusively on your product backlog.
                </p>
                <ul className="practice-features">
                  <li>Direct Slack/Discord &amp; GitHub integration</li>
                  <li>Daily standups &amp; bi-weekly sprint demos</li>
                  <li>Flexible scaling (ramp up or down anytime)</li>
                  <li>Full velocity tracking &amp; transparent burndown</li>
                </ul>
              </div>

              <div className="engagement-card">
                <h3 className="engagement-title">Managed 24/7 SLA &amp; Maintenance</h3>
                <p className="engagement-desc">
                  For high-stakes production systems and live POS deployments that cannot afford
                  unscheduled downtime or unpatched vulnerabilities.
                </p>
                <ul className="practice-features">
                  <li>Guaranteed response time SLAs (up to 15-min)</li>
                  <li>24/7 uptime monitoring &amp; automated alerts</li>
                  <li>Security patch management &amp; OS updates</li>
                  <li>Monthly performance optimization reports</li>
                </ul>
              </div>
            </div>

            <div
              style={{
                marginTop: 40,
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                padding: 30,
              }}
              className="glass-card"
            >
              <div className="guarantees-grid">
                <div>
                  <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>🔒</div>
                  <h4
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "#0f172a",
                      marginBottom: 6,
                    }}
                  >
                    100% IP Ownership
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    All source code, repositories, graphics, and database schemas belong exclusively
                    to you from day one.
                  </p>
                </div>
                <div>
                  <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>🤝</div>
                  <h4
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "#0f172a",
                      marginBottom: 6,
                    }}
                  >
                    Strict Mutual NDA
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    Your trade secrets, architectural blueprints, and customer data are protected
                    under legally binding non-disclosure.
                  </p>
                </div>
                <div>
                  <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>⚡</div>
                  <h4
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "#0f172a",
                      marginBottom: 6,
                    }}
                  >
                    Sprint-Based Velocity
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    Working software deployed to staging every two weeks. No endless design loops or
                    vaporware.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXECUTIVE PDF BROCHURE DOWNLOAD CALLOUT */}
        <section className="section no-print pdf-banner-section">
          <div className="container">
            <div className="pdf-banner-card">
              <div className="pdf-banner-content">
                <div className="pdf-banner-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      color: "#1d4ed8",
                      textTransform: "uppercase",
                      letterSpacing: "0.6px",
                      marginBottom: 4,
                    }}
                  >
                    <span>Official PDF Deck</span> &bull; <span>4-Page Comprehensive Profile</span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.35rem",
                      fontWeight: 800,
                      color: "#0f172a",
                      marginBottom: 6,
                    }}
                  >
                    Download Our Complete Corporate Capability Deck
                  </h3>
                  <p
                    style={{
                      fontSize: "0.92rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    Includes architectural blueprints for custom web apps, offline-first smart POS
                    hardware certifications (ESC/POS, Sunmi, barcode scanners), verified case study
                    KPIs, and engagement models.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <a
                  href={SITE_CONFIG.pdfProfilePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>View Online</span>
                </a>
                <a
                  href={SITE_CONFIG.pdfProfilePath}
                  download="OpenITSolutions_Company_Profile.pdf"
                  className="btn btn-primary"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download PDF (410 KB)</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DIRECT CONTACT & PROPOSAL REQUEST SECTION */}
        <section className="section" id="contact">
          <div className="container">
            <div className="section-header">
              <div className="badge">Initiate Collaboration</div>
              <h2 className="section-title">Schedule an Architectural Consultation</h2>
              <p className="section-desc">
                Reach out directly to our engineering leadership for technical scoping, RFP
                submissions, or system architecture reviews.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info-card">
                <div className="badge" style={{ marginBottom: 12 }}>
                  Executive Contacts
                </div>
                <h2 className="contact-info-title" style={{ fontSize: "1.55rem" }}>
                  Speak Directly with Engineering Leadership
                </h2>
                <p className="contact-info-desc">
                  Reach out for architecture consultations, enterprise scoping, RFPs, or technical
                  feasibility inquiries. We respond within 24 business hours.
                </p>

                <div className="contact-channel-list">
                  <div className="contact-channel">
                    <div className="channel-icon channel-whatsapp">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    </div>
                    <div className="channel-content">
                      <span>Direct WhatsApp Hotline</span>
                      <h6>
                        <a href={waHotlineUrl} target="_blank" rel="noopener noreferrer">
                          {SITE_CONFIG.phone} &bull;{" "}
                          <span
                            style={{
                              color: "#16a34a",
                              textDecoration: "underline",
                              fontSize: "0.85rem",
                            }}
                          >
                            Chat Now
                          </span>
                        </a>
                      </h6>
                    </div>
                  </div>

                  <div className="contact-channel">
                    <div className="channel-icon channel-phone">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div className="channel-content">
                      <span>Telephone Hotline</span>
                      <h6>
                        <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phone}</a> /{" "}
                        <a href={SITE_CONFIG.secondaryPhoneHref}>
                          {SITE_CONFIG.secondaryPhone}
                        </a>
                      </h6>
                    </div>
                  </div>

                  <div className="contact-channel">
                    <div className="channel-icon channel-email">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="channel-content">
                      <span>Corporate Email</span>
                      <h6>
                        <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                      </h6>
                    </div>
                  </div>
                </div>

                <div className="nda-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <div>
                    <strong>Strict NDA &amp; 100% IP Ownership:</strong> Your codebase and
                    architectural designs remain strictly confidential.
                  </div>
                </div>
              </div>

              <div className="contact-form-card">
                <h3 className="contact-info-title" style={{ fontSize: "1.5rem", marginBottom: 8 }}>
                  Request Scope &amp; Proposal
                </h3>
                <p
                  className="contact-info-desc"
                  style={{ fontSize: "0.92rem", marginBottom: 24 }}
                >
                  Submit your project objectives or RFP. Our architecture squad will review
                  technical feasibility and contact you within 24 business hours.
                </p>

                <ContactForm variant="compact" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="profile" />
    </ToastProvider>
  );
}
