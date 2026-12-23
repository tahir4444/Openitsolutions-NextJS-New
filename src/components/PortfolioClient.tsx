"use client";

import { useEffect, useMemo, useState } from "react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";
import ContactForm from "./ContactForm";
import Footer from "./Footer";
import Header from "./Header";
import { ToastProvider } from "./ToastProvider";

type CategoryKey = "all" | "pos" | "ecommerce" | "web" | "mobile" | "cloud";

interface PortfolioProject {
  id: string;
  categories: Exclude<CategoryKey, "all">[];
  badgeClass: string;
  badgeLabel: string;
  clientType: string;
  title: string;
  desc: string;
  metricHighlight: string;
  metricSuffix: string;
  tags: { label: string; highlight?: boolean }[];
  searchKeywords: string;
  modalBadge: string;
  client: string;
  challenge: string;
  solution: string;
  architecture: string[];
  roi: string[];
}

const PROJECTS: PortfolioProject[] = [
  {
    id: "omnipos",
    categories: ["pos"],
    badgeClass: "badge-pos",
    badgeLabel: "Smart POS System",
    clientType: "Retail Supermarket Chain",
    title: "OmniPOS: 28-Store Offline-First Cloud Retail POS",
    desc: "High-concurrency retail point of sale engine with sub-30ms barcode scanning, offline SQLite local ledger, multi-lane cash drawer triggers, and automatic central cloud inventory sync upon reconnection.",
    metricHighlight: "+320% Checkout Velocity",
    metricSuffix: "0 mins downtime in 14 months",
    tags: [
      { label: "Offline SQLite" },
      { label: "React 18" },
      { label: "ESC/POS" },
      { label: "Sunmi Android" },
      { label: "FastAPI" },
    ],
    searchKeywords: "sqlite react fastapi escpos websockets sunmi thermal printers offline",
    modalBadge: "Smart POS Ecosystem",
    client: "Multi-Branch Supermarket Chain (Delhi-NCR)",
    challenge:
      "During high-traffic weekend peaks, intermittent internet connection caused standard cloud POS systems to stall, leading to 15+ minute checkout queues, frustrated shoppers, and lost sales.",
    solution:
      "Architected an offline-first transactional engine using local SQLite indexed storage. Every transaction, SKU lookup, and discount calculation operates locally with zero internet dependency. Background WebSockets replicate data to the central cloud ledger when connectivity is available with automated conflict resolution.",
    architecture: [
      "Frontend: React 18 with virtualized datagrid for 50,000+ SKU instant lookup",
      "Local Storage: High-performance SQLite database embedded inside each billing counter",
      "Peripheral Drivers: Direct ESC/POS byte protocol generator for Star Micronics & TVS thermal printers",
      "Hardware: Certified for Sunmi Android POS terminals, Honeywell 2D scanners & RJ11 cash drawers",
      "Backend Sync: Python FastAPI with WebSocket event streaming and PostgreSQL central master",
    ],
    roi: [
      "+320% faster billing throughput (sub-30ms barcode lookup)",
      "Zero seconds of transaction downtime across 14 continuous months",
      "100% data fidelity with zero double-entry or duplicate SKU decrements",
    ],
  },
  {
    id: "magento2",
    categories: ["ecommerce"],
    badgeClass: "badge-ecommerce",
    badgeLabel: "E-Commerce & B2B",
    clientType: "Industrial Supply & Wholesale",
    title: "ApexWholesale: Magento 2 Enterprise B2B Marketplace",
    desc: "Enterprise Adobe Commerce (Magento 2) multi-store implementation supporting 5,000+ verified B2B wholesale buyers, dynamic customer tier pricing, ERP inventory sync, and Varnish cache acceleration.",
    metricHighlight: "4.2x Mobile Conversion Surge",
    metricSuffix: "Sub-second search on 40k+ SKUs",
    tags: [
      { label: "Magento 2", highlight: true },
      { label: "PHP 8.3" },
      { label: "Elasticsearch" },
      { label: "Varnish" },
      { label: "Redis" },
    ],
    searchKeywords: "magento magento2 php elasticsearch varnish b2b wholesale erp mysql redis",
    modalBadge: "E-Commerce & B2B",
    client: "Industrial Supply & Wholesale Distributor (5,000+ Retailers)",
    challenge:
      "A legacy B2B portal struggled with slow catalog navigation on 40,000+ SKUs, complex tiered volume discounts, manual credit checks, and lack of real-time multi-warehouse inventory visibility.",
    solution:
      "Engineered an enterprise Adobe Commerce (Magento 2) platform customized with specialized B2B wholesale pricing matrices, automated ERP inventory sync, Elasticsearch full-text indexing, and Varnish edge caching.",
    architecture: [
      "Platform: Enterprise Magento 2.4 (Adobe Commerce) on PHP 8.3 with custom modules",
      "Search Engine: Elasticsearch 8 with phonetic spelling correction and sub-second facet filtering",
      "Caching: Varnish Full Page Cache (FPC) with Redis session and backend object cache",
      "Integration: Automated bi-directional ERP sync for credit lines, customer invoices & back-orders",
      "Security: 2-Factor Authentication for wholesale buyers and isolated buyer catalogs",
    ],
    roi: [
      "4.2x mobile order surge among wholesale commercial buyers",
      "Sub-second page load times across 40,000+ industrial product SKUs",
      "-75% reduction in manual customer service order reconciliation calls",
    ],
  },
  {
    id: "woocommerce",
    categories: ["ecommerce"],
    badgeClass: "badge-ecommerce",
    badgeLabel: "E-Commerce & Headless",
    clientType: "Direct-to-Consumer Apparel",
    title: "VeloxWear: WordPress & WooCommerce Headless Store",
    desc: "Ultra-fast decoupled digital storefront powered by WordPress & WooCommerce headless REST APIs with a Next.js 14 frontend, 1-click Stripe Apple Pay checkout, and zero layout shifts.",
    metricHighlight: "98 Google Lighthouse",
    metricSuffix: "0.6s Time-to-First-Byte Globally",
    tags: [
      { label: "WordPress", highlight: true },
      { label: "WooCommerce", highlight: true },
      { label: "Next.js 14" },
      { label: "Stripe" },
      { label: "TailwindCSS" },
    ],
    searchKeywords: "wordpress woocommerce nextjs stripe headless ecommerce php checkout",
    modalBadge: "E-Commerce & Headless",
    client: "Direct-to-Consumer International Apparel Brand",
    challenge:
      "A monolithic standard WooCommerce setup suffered an 8-second mobile page load time and high layout shifts during social media flash sale campaigns, driving shopping cart abandonment above 70%.",
    solution:
      "Rebuilt the customer-facing storefront as a decoupled Next.js 14 application powered by WordPress & WooCommerce REST APIs, localized Stripe / Apple Pay checkout, and Cloudflare edge caching.",
    architecture: [
      "Storefront: Next.js 14 App Router with Incremental Static Regeneration (ISR)",
      "Catalog API: WordPress & WooCommerce backend with customized REST endpoints",
      "Payments: Native Stripe Element with Apple Pay, Google Pay, and localized multi-currency",
      "Search: Algolia instant search with automated WooCommerce product sync webhooks",
      "CDN: Cloudflare Enterprise WAF with image optimization & Brotli compression",
    ],
    roi: [
      "98 Google Lighthouse mobile performance score",
      "+44% overall checkout conversion lift within 60 days of launch",
      "0.6-second Time-to-First-Byte (TTFB) globally",
    ],
  },
  {
    id: "swiftlog",
    categories: ["mobile"],
    badgeClass: "badge-mobile",
    badgeLabel: "Mobile Platform",
    clientType: "Global Freight & Courier Logistics",
    title: "SwiftLog: Global On-Demand Fleet Logistics App",
    desc: "High-velocity Flutter application with background GPS geofencing, Bluetooth beacon parcel scanning, offline digital proof-of-delivery (POD) signature capture, and automated courier dispatching.",
    metricHighlight: "120,000+ Daily Active Drivers",
    metricSuffix: "-38% Delivery Turnaround Time",
    tags: [
      { label: "Flutter" },
      { label: "Firebase" },
      { label: "BLE Barcode" },
      { label: "Google Maps API" },
      { label: "PostgreSQL" },
    ],
    searchKeywords: "flutter mobile ios android ble geofencing maps postgresql logistics",
    modalBadge: "Mobile Platform",
    client: "Cross-Border Freight & Courier Operator",
    challenge:
      "Dispatching over 100,000 couriers manually led to delayed package deliveries, missing proof-of-delivery (POD) paperwork, and poor GPS tracking in high-density urban zones.",
    solution:
      "Developed a high-velocity Flutter mobile application for iOS and Android featuring low-battery background GPS geofencing, BLE barcode parcel scanning, offline digital signature capture, and automated push notification dispatching.",
    architecture: [
      "Mobile Core: Flutter single-codebase delivering native 60fps on iOS & Android",
      "Telemetry: Low-power background GPS geofencing and real-time route optimization",
      "Hardware: Bluetooth Low Energy (BLE) barcode parcel ring scanner integration",
      "Backend: Node.js microservices with PostgreSQL spatial PostGIS indexes",
      "Offline Mode: SQLite local storage saving POD signatures and dispatch confirmations offline",
    ],
    roi: [
      "120,000+ active daily couriers across 6 countries",
      "-38% average delivery turnaround time",
      "4.9-star rating on Google Play and Apple App Store",
    ],
  },
  {
    id: "datapulse",
    categories: ["web"],
    badgeClass: "badge-web",
    badgeLabel: "Enterprise Web SaaS",
    clientType: "FinTech Treasury & Liquidity",
    title: "DataPulse: Real-Time Financial Telemetry Portal",
    desc: "Reactive financial dashboard backed by Python FastAPI and Redis pub/sub streaming. Aggregates millions of transactional ledger events with sub-50ms query response times and SOC2 audit compliance.",
    metricHighlight: "Sub-50ms Query Latency on 20M+ Records",
    metricSuffix: "100% Automated PDF Compliance",
    tags: [
      { label: "Python FastAPI" },
      { label: "React 18" },
      { label: "Redis Pub/Sub" },
      { label: "PostgreSQL" },
      { label: "Docker" },
    ],
    searchKeywords: "fastapi react python postgresql redis docker fintech saas telemetry",
    modalBadge: "Enterprise Web SaaS",
    client: "FinTech Treasury & Liquidity SaaS Provider",
    challenge:
      "Corporate treasury desks required immediate sub-second visibility into global liquidity flows, foreign exchange exposure, and settlement pipelines without waiting for overnight batch syncs.",
    solution:
      "Built a reactive telemetry dashboard backed by Python FastAPI and Redis pub/sub streaming. Aggregates millions of transactional ledger events with sub-50ms query response times and SOC2 audit compliance.",
    architecture: [
      "Frontend: React 18 with virtualized canvas charting and real-time WebSockets",
      "Backend API: Python FastAPI with asynchronous event loop processing",
      "Event Bus: Redis Streams pub/sub for real-time order matching and rate telemetry",
      "Database: PostgreSQL with TimescaleDB time-series partitioning",
      "Security: Role-Based Access Control (RBAC), SSO & automated PDF audit reports",
    ],
    roi: [
      "Sub-50ms query latency on 20,000,000+ financial transaction records",
      "100% automated SOC2-ready compliance audit exports",
      "Adopted by 35+ institutional treasury teams managing $4B+ in monthly flow",
    ],
  },
  {
    id: "restoflow",
    categories: ["pos"],
    badgeClass: "badge-pos",
    badgeLabel: "Hospitality POS & KDS",
    clientType: "Multi-Level Dining & Bar Venue",
    title: "RestoFlow: Multi-Kitchen Restaurant POS & KDS",
    desc: "Touch-optimized POS terminal with visual floor plans, waitstaff handheld tablets, and an intelligent Kitchen Display System (KDS) routing preparation orders to distinct thermal bar and kitchen printers.",
    metricHighlight: "-45% Ticket Preparation Errors",
    metricSuffix: "+28% Table Turnover Rate",
    tags: [
      { label: "Electron" },
      { label: "React" },
      { label: "WebSockets" },
      { label: "ESC/POS" },
      { label: "Sunmi Android" },
    ],
    searchKeywords: "electron react websockets escpos sunmi android restaurant kds pos",
    modalBadge: "Hospitality POS & KDS",
    client: "High-Volume Multi-Level Dining Venue",
    challenge:
      "High-volume dining venue suffered severe order mix-ups and delayed tickets between the cocktail bar and two distinct kitchen preparation lines during peak rush hours.",
    solution:
      "Engineered a touch-optimized POS terminal with visual floor plans, waitstaff handheld tablets, and an intelligent Kitchen Display System (KDS) routing preparation orders to distinct thermal bar and kitchen printers.",
    architecture: [
      "Terminal Runtime: Electron + React desktop terminal with full offline caching",
      "Mobile Waitstaff: Android handheld ordering app with Bluetooth thermal printers",
      "Kitchen Routing: Smart WebSocket dispatch routing bar orders to bar printers and grill orders to kitchen KDS",
      "Hardware: ESC/POS bytecode generation for TVS, Star Micronics, and Sunmi Android terminals",
    ],
    roi: [
      "-45% ticket preparation and order routing errors",
      "+28% table turnover rate during weekend dinner rushes",
      "Real-time beverage and liquor inventory tracking with zero discrepancy",
    ],
  },
  {
    id: "medconnect",
    categories: ["web", "mobile"],
    badgeClass: "badge-web",
    badgeLabel: "Healthcare Telemedicine",
    clientType: "Multi-Specialty Clinic Network",
    title: "MedConnect: HIPAA Telemedicine & EHR Portal",
    desc: "WebRTC encrypted video consultation pipeline with 256-bit AES database encryption, multi-factor practitioner authentication, and automated digital prescription dispatch via WhatsApp/SMS.",
    metricHighlight: "45,000+ Completed Consultations",
    metricSuffix: "Zero Security Breaches",
    tags: [
      { label: "React" },
      { label: "WebRTC" },
      { label: "Node.js" },
      { label: "AES-256" },
      { label: "Twilio API" },
    ],
    searchKeywords: "webrtc react nodejs aes256 twilio healthcare telemedicine",
    modalBadge: "Healthcare Telemedicine",
    client: "Multi-Specialty Healthcare Network",
    challenge:
      "A multi-clinic healthcare group required a secure, cross-device telemedicine portal with end-to-end encrypted video consultations, electronic health record (EHR) access, and digital prescription dispatch.",
    solution:
      "Developed a WebRTC-based video consultation pipeline with 256-bit AES database encryption, multi-factor doctor authentication, and seamless digital prescription dispatch via WhatsApp/SMS.",
    architecture: [
      "Video Protocol: WebRTC peer-to-peer with Twilio TURN fallback for low-bandwidth clinics",
      "Security: HIPAA-compliant 256-bit AES database encryption at rest & in transit",
      "Prescriptions: Automated vector PDF prescription generation with cryptographic doctor signature",
      "Dispatch: Automated appointment reminders and prescription links sent via WhatsApp API",
    ],
    roi: [
      "45,000+ patient video consultations completed",
      "Zero security incidents or HIPAA compliance violations",
      "99.98% video call connection success rate across low-bandwidth 4G networks",
    ],
  },
  {
    id: "cloudops",
    categories: ["cloud"],
    badgeClass: "badge-cloud",
    badgeLabel: "Cloud & DevOps",
    clientType: "Enterprise SaaS Multi-Tenant Platform",
    title: "CloudOps: Multi-Region Kubernetes & WAF Cluster",
    desc: "Automated high-availability AWS EKS Kubernetes clusters provisioned via Terraform IaC. Features GitHub Actions CI/CD rolling updates, Cloudflare Enterprise WAF DDoS protection, and automated disaster recovery.",
    metricHighlight: "99.999% Verified Uptime",
    metricSuffix: "Sub-2-Minute Disaster Recovery RTO",
    tags: [
      { label: "Kubernetes" },
      { label: "AWS EKS" },
      { label: "Terraform" },
      { label: "Cloudflare WAF" },
      { label: "GitHub Actions" },
    ],
    searchKeywords: "kubernetes aws eks terraform docker cloudflare waf devops cicd",
    modalBadge: "Cloud & DevOps",
    client: "Enterprise SaaS High-Concurrency Platform",
    challenge:
      "An enterprise SaaS platform experienced unexpected traffic spikes and regional outages that overwhelmed monolithic application servers, creating 502 Bad Gateway errors.",
    solution:
      "Migrated infrastructure to an automated multi-region AWS EKS Kubernetes cluster provisioned via Terraform IaC, with Cloudflare Enterprise WAF DDoS mitigation and GitHub Actions CI/CD.",
    architecture: [
      "Orchestration: Kubernetes (AWS EKS) with Horizontal Pod Autoscalers (HPA)",
      "Infrastructure as Code: Terraform scripts managing VPCs, subnets, and clusters",
      "CI/CD: GitHub Actions pipeline with automated canary testing and rolling zero-downtime updates",
      "Edge Security: Cloudflare Enterprise WAF with rate limiting and automated bot management",
    ],
    roi: [
      "99.999% verified production uptime over the past 24 months",
      "Sub-2-minute disaster recovery Recovery Time Objective (RTO)",
      "-35% reduction in monthly cloud infrastructure expenses through auto-scaling",
    ],
  },
];

const TABS: { key: CategoryKey; label: string; count: number }[] = [
  { key: "all", label: "All Deliverables", count: 8 },
  { key: "pos", label: "Point of Sale (POS)", count: 2 },
  { key: "ecommerce", label: "E-Commerce (Magento & Woo)", count: 2 },
  { key: "web", label: "Web & Enterprise SaaS", count: 2 },
  { key: "mobile", label: "Mobile Applications", count: 2 },
  { key: "cloud", label: "Cloud & DevOps", count: 1 },
];

export default function PortfolioClient() {
  const [category, setCategory] = useState<CategoryKey>("all");
  const [search, setSearch] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const caseParam = params.get("case");
        const filterParam = params.get("filter") as CategoryKey | null;
        const hash = window.location.hash.replace("#", "").toLowerCase();

        if (caseParam && PROJECTS.some((p) => p.id === caseParam)) {
          setSelectedProjectId(caseParam);
        } else if (hash && PROJECTS.some((p) => p.id === hash)) {
          setSelectedProjectId(hash);
        } else if (filterParam && TABS.some((t) => t.key === filterParam)) {
          setCategory(filterParam);
        } else if (["pos", "ecommerce", "web", "mobile", "cloud"].includes(hash)) {
          setCategory(hash as CategoryKey);
        }
      } catch {
        // ignore URL parse errors
      }
    });
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProjectId ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProjectId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProjectId(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = search.toLowerCase().trim();
    return PROJECTS.filter((p) => {
      const matchesCat = category === "all" || p.categories.includes(category);
      const haystack = `${p.title} ${p.desc} ${p.clientType} ${p.searchKeywords} ${p.tags
        .map((t) => t.label)
        .join(" ")}`.toLowerCase();
      const matchesSearch = !q || haystack.includes(q);
      return matchesCat && matchesSearch;
    });
  }, [category, search]);

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) || null,
    [selectedProjectId]
  );

  const waPortfolioUrl = getWhatsAppUrl(
    "Hello Open IT Solutions, we reviewed your Portfolio and would like to discuss a project"
  );
  const waHotlineUrl = getWhatsAppUrl(
    "Hello Open IT Solutions, I would like to discuss an engineering project"
  );

  return (
    <ToastProvider>
      <Header variant="portfolio" />

      <main>
        {/* PORTFOLIO HERO */}
        <section className="portfolio-hero">
          <div className="container">
            <div className="profile-badge-row">
              <span className="profile-pill">
                <span className="status-dot" /> Engineering Portfolio &amp; Case Studies
              </span>
              <span className="profile-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                50+ Enterprise Deployments
              </span>
              <span className="profile-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                100% IP &amp; Code Transfer
              </span>
            </div>

            <h1 className="hero-title" style={{ maxWidth: 960, marginBottom: 20 }}>
              Proven Systems That Scale:{" "}
              <span className="gradient-text">POS, E-Commerce, Web &amp; Mobile</span> Case Studies.
            </h1>

            <p
              className="hero-subtitle"
              style={{
                maxWidth: 840,
                fontSize: "1.15rem",
                lineHeight: 1.7,
                color: "var(--text-secondary)",
              }}
            >
              Discover how Open IT Solutions delivers tangible ROI through bulletproof software
              architecture. From high-throughput offline POS checkout terminals and enterprise
              Magento 2 / WooCommerce platforms to reactive SaaS telemetry engines and
              cross-platform Flutter applications.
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
                href="#contact"
                className="btn btn-secondary"
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                <span>Request Architecture Review</span>
              </a>

              <a
                href={waPortfolioUrl}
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

        {/* INTERACTIVE PORTFOLIO FILTER & PROJECT GRID */}
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="container">
            <div className="portfolio-filter-container">
              <div className="portfolio-filter-group" id="portfolioTabs">
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`portfolio-tab-btn${category === tab.key ? " active" : ""}`}
                    onClick={() => setCategory(tab.key)}
                  >
                    {tab.label} <span className="portfolio-tab-count">{tab.count}</span>
                  </button>
                ))}
              </div>

              <div className="portfolio-search-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  id="portfolioSearch"
                  placeholder="Search by tech (e.g. Magento, POS, Flutter)..."
                  aria-label="Search portfolio projects"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="portfolio-grid-container" id="portfolioGrid">
              {filteredProjects.map((project) => (
                <div key={project.id} className="project-card">
                  <div className="project-card-header">
                    <span className={`project-badge ${project.badgeClass}`}>
                      {project.badgeLabel}
                    </span>
                    <span className="project-client-type">{project.clientType}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>
                  <div className="project-metric-box">
                    Verified ROI: <strong>{project.metricHighlight}</strong> &bull;{" "}
                    {project.metricSuffix}
                  </div>
                  <div className="project-tech-tags">
                    {project.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className="tech-tag"
                        style={
                          tag.highlight
                            ? {
                                background: "rgba(225, 29, 72, 0.1)",
                                borderColor: "rgba(225, 29, 72, 0.3)",
                                color: "#e11d48",
                                fontWeight: 600,
                              }
                            : undefined
                        }
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                  <div className="project-footer-action">
                    <button
                      type="button"
                      className="project-detail-btn"
                      onClick={() => setSelectedProjectId(project.id)}
                    >
                      <span>View Architecture Blueprint</span> &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div id="noResultsBox" style={{ textAlign: "center", padding: "60px 20px" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🔍</div>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "#0f172a",
                    marginBottom: 8,
                  }}
                >
                  No projects matched your criteria
                </h3>
                <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>
                  Try clearing your filter or searching for another keyword.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setCategory("all");
                    setSearch("");
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* BROCHURE CALLOUT BANNER */}
        <section className="section pdf-banner-section" style={{ padding: "0 0 60px" }}>
          <div className="container">
            <div className="pdf-banner-card">
              <div style={{ maxWidth: 680 }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "#1d4ed8",
                    textTransform: "uppercase",
                    letterSpacing: "0.6px",
                    marginBottom: 6,
                  }}
                >
                  <span>Official PDF Capability Deck</span> &bull;{" "}
                  <span>4-Page Comprehensive Profile</span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.45rem",
                    fontWeight: 800,
                    color: "#0f172a",
                    marginBottom: 8,
                  }}
                >
                  Download Our Verified Case Studies &amp; Architectural Schemas
                </h3>
                <p
                  style={{
                    fontSize: "0.94rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Includes hardware specifications for POS peripherals (Sunmi, Epson, Star),
                  dual-sync blueprints, Magento 2 &amp; WooCommerce architectures, and commercial
                  milestone engagement models.
                </p>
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
                  <span>Download PDF Deck (410 KB)</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* VERIFIED CLIENT TESTIMONIALS */}
        <section
          className="section"
          id="testimonials"
          style={{ background: "#f8fafc", borderTop: "1px solid var(--border-subtle)" }}
        >
          <div className="container">
            <div className="section-header">
              <div className="badge">Verified Client Outcomes</div>
              <h2 className="section-title">What Engineering &amp; Operations Leaders Say</h2>
              <p className="section-desc">
                Authentic feedback from retail vice presidents, enterprise founders, and technical
                directors who rely on Open IT Solutions for mission-critical POS and software
                systems.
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
                    internet. Cashiers scan at sub-30ms speeds with automated ESC/POS thermal
                    printing on our Sunmi terminals. We have logged zero seconds of billing downtime
                    in over a year.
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
                      Verified Magento 2 Enterprise
                    </span>
                    <div className="stars-rating">★★★★★</div>
                  </div>
                  <div className="testimonial-kpi-pill">
                    🚀 4.2x Mobile B2B Re-orders • Sub-200ms Search on 40k+ SKUs
                  </div>
                  <p className="testimonial-text">
                    Managing 40,000+ industrial SKUs and 5,000 verified wholesale buyers with tier
                    pricing and GST invoice automation was choking our old platform. Open IT
                    Solutions re-architected our Magento 2 catalog with Elasticsearch, custom Redis
                    caching, and real-time ERP inventory sync. Mobile wholesale orders grew 4.2x in
                    the first quarter, and search queries return instantaneously.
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
                      Verified WooCommerce Headless
                    </span>
                    <div className="stars-rating">★★★★★</div>
                  </div>
                  <div className="testimonial-kpi-pill">
                    📈 98 Google Lighthouse • 0.6s Global TTFB • +44% Conversion
                  </div>
                  <p className="testimonial-text">
                    Our monolithic WooCommerce store was crawling at 7-8 second load times during
                    social media flash sales, causing 70%+ cart drop-offs. Open IT Solutions
                    decoupled our frontend using Next.js 14 and edge caching while keeping our
                    WooCommerce order backend intact. Our page speed score jumped to 98/100, global
                    TTFB dropped to 0.6s, and checkout conversions surged by 44%.
                  </p>
                </div>
                <div className="client-meta">
                  <div className="client-avatar avatar-emerald">AV</div>
                  <div className="client-info">
                    <h5>Alistair Vance</h5>
                    <span className="client-role">Co-Founder &amp; Head of Product, Velox Apparel</span>
                    <span className="client-location">📍 London, UK &amp; Singapore</span>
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
                    Building a high-throughput driver dispatch app with background GPS geofencing,
                    BLE barcode scanning in low-signal basements, and offline digital
                    proof-of-delivery was a high-stakes challenge. Open IT Solutions delivered our
                    Flutter application ahead of schedule. It maintains a 99.98% crash-free rate
                    across 120,000+ daily active couriers on iOS and Android.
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

              <div className="testimonial-card">
                <div>
                  <div className="testimonial-top-row">
                    <span className="testimonial-verified-badge">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Verified Restaurant POS &amp; KDS
                    </span>
                    <div className="stars-rating">★★★★★</div>
                  </div>
                  <div className="testimonial-kpi-pill">
                    🍽️ -45% Kitchen Ticket Errors • +28% Table Turnover
                  </div>
                  <p className="testimonial-text">
                    In a high-energy dining room, delays between waitstaff, the bar, and multiple
                    kitchens cause immediate friction. Open IT Solutions designed our touch POS
                    terminals and handheld ordering tablets. Orders route instantly via WebSockets
                    to designated station screens with automated hold-and-fire timing. Food prep
                    mistakes fell 45%, and weekend table turns rose 28%.
                  </p>
                </div>
                <div className="client-meta">
                  <div className="client-avatar avatar-rose">AR</div>
                  <div className="client-info">
                    <h5>Chef Ananya Roy</h5>
                    <span className="client-role">
                      Founder &amp; Managing Partner, Spice Route Dining
                    </span>
                    <span className="client-location">📍 Bangalore, India (5 Outlets)</span>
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
                      Verified Healthcare &amp; Cloud
                    </span>
                    <div className="stars-rating">★★★★★</div>
                  </div>
                  <div className="testimonial-kpi-pill">
                    🔒 45,000+ Consultations • Zero Security Breaches • 99.99% Uptime
                  </div>
                  <p className="testimonial-text">
                    Patient privacy and video reliability are non-negotiable for our clinic network.
                    Open IT Solutions built our WebRTC consultation platform with 256-bit AES
                    encryption and automated WhatsApp prescription dispatch. Their multi-region
                    Kubernetes cluster handled a 10x seasonal patient surge without a blip.
                    Professional, punctual, and strictly HIPAA-conscious.
                  </p>
                </div>
                <div className="client-meta">
                  <div className="client-avatar">HS</div>
                  <div className="client-info">
                    <h5>Dr. Hemant Sharma</h5>
                    <span className="client-role">Medical Director, CuraHealth Network</span>
                    <span className="client-location">📍 Gurgaon &amp; Jaipur, India</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DIRECT CONTACT & PROPOSAL REQUEST SECTION */}
        <section
          className="section"
          id="contact"
          style={{ background: "#ffffff", borderTop: "1px solid var(--border-subtle)" }}
        >
          <div className="container">
            <div className="section-header">
              <div className="badge">Start Your Project</div>
              <h2 className="section-title">Schedule an Architectural Feasibility Call</h2>
              <p className="section-desc">
                Speak directly with our senior software engineers. We provide confidential
                architectural feasibility assessments, ballpark estimates, and milestone plans
                within 24 hours.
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
                          {SITE_CONFIG.phone}
                        </a>{" "}
                        /{" "}
                        <a
                          href={`${SITE_CONFIG.secondaryWhatsappBase}?text=${encodeURIComponent(
                            "Hello Open IT Solutions, I reviewed your Portfolio and would like to discuss a project"
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {SITE_CONFIG.secondaryPhone}
                        </a>{" "}
                        &bull;{" "}
                        <a
                          href={waHotlineUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "#16a34a",
                            textDecoration: "underline",
                            fontSize: "0.85rem",
                          }}
                        >
                          Chat Now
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

                  <div className="contact-channel">
                    <div className="channel-icon channel-web">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </div>
                    <div className="channel-content">
                      <span>Verified Engineering HQ</span>
                      <h6>openitsolutions.in &bull; {SITE_CONFIG.location}</h6>
                    </div>
                  </div>
                </div>

                <div className="nda-badge" style={{ marginBottom: 24 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <div>
                    <strong>Strict NDA &amp; 100% IP Ownership:</strong> Your codebase, architectural
                    designs, and trade secrets remain strictly confidential.
                  </div>
                </div>

                <div className="no-print">
                  <a
                    href={SITE_CONFIG.pdfProfilePath}
                    download="OpenITSolutions_Company_Profile.pdf"
                    className="btn btn-secondary"
                    style={{
                      width: "100%",
                      display: "flex",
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
                    <span>Download PDF Capability Deck (4 Pages)</span>
                  </a>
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

      {/* PROJECT ARCHITECTURAL DETAIL MODAL */}
      <div
        className={`portfolio-modal-overlay${selectedProject ? " active" : ""}`}
        id="projectModal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedProjectId(null);
        }}
      >
        <div className="portfolio-modal-card">
          <button
            type="button"
            className="modal-close-button"
            id="modalCloseBtn"
            aria-label="Close modal"
            onClick={() => setSelectedProjectId(null)}
          >
            &times;
          </button>

          {selectedProject && (
            <div id="modalDynamicContent">
              <div style={{ marginBottom: 20 }}>
                <span className="badge" style={{ marginBottom: 8 }}>
                  {selectedProject.modalBadge}
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.6rem",
                    color: "#0f172a",
                    marginBottom: 6,
                    lineHeight: 1.3,
                  }}
                >
                  {selectedProject.title}
                </h2>
                <div style={{ fontSize: "0.88rem", color: "var(--text-muted)", fontWeight: 500 }}>
                  Client: {selectedProject.client}
                </div>
              </div>

              <div
                style={{
                  background: "#f8fafc",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-md)",
                  padding: 18,
                  marginBottom: 20,
                }}
              >
                <h4
                  style={{
                    fontSize: "0.92rem",
                    fontWeight: 700,
                    color: "#ef4444",
                    marginBottom: 6,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  The Operational Challenge
                </h4>
                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {selectedProject.challenge}
                </p>
              </div>

              <div
                style={{
                  background: "#f0fdf4",
                  border: "1px solid #bbf7d0",
                  borderRadius: "var(--radius-md)",
                  padding: 18,
                  marginBottom: 24,
                }}
              >
                <h4
                  style={{
                    fontSize: "0.92rem",
                    fontWeight: 700,
                    color: "#16a34a",
                    marginBottom: 6,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  Engineered Solution &amp; Architecture
                </h4>
                <p style={{ fontSize: "0.92rem", color: "#1e293b", lineHeight: 1.6, margin: 0 }}>
                  {selectedProject.solution}
                </p>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h4
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: 10,
                  }}
                >
                  Technical Blueprint &amp; Stack Highlights
                </h4>
                <ul
                  style={{
                    paddingLeft: 20,
                    fontSize: "0.9rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.8,
                    margin: 0,
                  }}
                >
                  {selectedProject.architecture.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  background: "#eff6ff",
                  border: "1px solid #bfdbfe",
                  borderRadius: "var(--radius-md)",
                  padding: 18,
                  marginBottom: 28,
                }}
              >
                <h4
                  style={{
                    fontSize: "0.92rem",
                    fontWeight: 700,
                    color: "#1d4ed8",
                    marginBottom: 8,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  Quantifiable ROI &amp; Outcomes
                </h4>
                <ul
                  style={{
                    paddingLeft: 20,
                    fontSize: "0.9rem",
                    color: "#1e293b",
                    lineHeight: 1.8,
                    margin: 0,
                  }}
                >
                  {selectedProject.roi.map((r) => (
                    <li key={r}>
                      <strong>{r}</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  justifyContent: "flex-end",
                  paddingTop: 18,
                  borderTop: "1px solid var(--border-subtle)",
                }}
              >
                <a
                  href={getWhatsAppUrl(
                    `Hello Open IT Solutions, I would like to discuss an architecture similar to ${selectedProject.title}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  💬 Discuss on WhatsApp
                </a>
                <a
                  href="#contact"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedProjectId(null)}
                >
                  Request Project Scope &rarr;
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer variant="portfolio" />
    </ToastProvider>
  );
}
