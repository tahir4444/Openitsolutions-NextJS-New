"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";

export type ServiceKey =
  | "web"
  | "mobile"
  | "ecommerce"
  | "cms"
  | "pos"
  | "cloud"
  | "automation";

const SERVICE_PAGE_LINKS: Record<ServiceKey, { href: string; label: string }> = {
  web: { href: "/custom-software", label: "Custom Software Page" },
  mobile: { href: "/mobile-app-development", label: "Mobile Apps Page" },
  ecommerce: { href: "/ecommerce-development", label: "E-Commerce Page" },
  cms: { href: "/custom-software", label: "Custom Software Page" },
  pos: { href: "/pos-software", label: "POS Systems Page" },
  cloud: { href: "/custom-software", label: "Cloud & Software Page" },
  automation: { href: "/custom-software", label: "Automation & Custom Software" },
};

interface ServiceDetail {
  title: string;
  content: ReactNode;
}

const SERVICE_DETAILS: Record<ServiceKey, ServiceDetail> = {
  web: {
    title: "Custom Web Application Engineering",
    content: (
      <>
        <p style={{ marginBottom: 16, color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          We architect resilient, high-speed web applications designed to support high concurrent
          user volumes, enterprise workflows, and complex business logic.
        </p>
        <h5 style={{ color: "#0284c7", marginBottom: 8, fontSize: "0.95rem" }}>
          Key Engineering Deliverables:
        </h5>
        <ul style={{ marginBottom: 20, paddingLeft: 20, color: "#0f172a", fontSize: "0.9rem", lineHeight: 1.8 }}>
          <li>Modern Reactive Frontends (React 18+, Next.js SSR/SSG, TypeScript, Tailwind)</li>
          <li>Scalable REST &amp; GraphQL Microservices in Node.js, Python, or Go</li>
          <li>Database Architecture (PostgreSQL, MongoDB, Redis caching with optimized indexing)</li>
          <li>Role-Based Access Control (RBAC), OAuth2, Single Sign-On (SSO) &amp; MFA</li>
          <li>Automated CI/CD deployment pipelines on AWS, Google Cloud, or Docker containers</li>
        </ul>
        <div
          style={{
            background: "rgba(2, 132, 199, 0.08)",
            padding: 14,
            borderRadius: 8,
            border: "1px solid rgba(2, 132, 199, 0.2)",
          }}
        >
          <strong style={{ color: "#0284c7" }}>Client Guarantee:</strong> 100% intellectual
          property ownership transferred upon project delivery with clean, documented source code.
        </div>
      </>
    ),
  },
  mobile: {
    title: "Android & iOS Mobile App Development",
    content: (
      <>
        <p style={{ marginBottom: 16, color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          End-to-end mobile engineering spanning cross-platform frameworks (Flutter &amp; React
          Native) and high-performance native implementations (Swift for iOS and Kotlin for
          Android).
        </p>
        <h5 style={{ color: "#0284c7", marginBottom: 8, fontSize: "0.95rem" }}>
          Key Engineering Deliverables:
        </h5>
        <ul style={{ marginBottom: 20, paddingLeft: 20, color: "#0f172a", fontSize: "0.9rem", lineHeight: 1.8 }}>
          <li>App Store &amp; Google Play Store end-to-end publishing &amp; compliance approvals</li>
          <li>Offline-First architecture with local SQLite/Realm data caching &amp; cloud sync</li>
          <li>Push notifications (Firebase Cloud Messaging, APNS) &amp; deep linking</li>
          <li>Hardware integration: Camera, Bluetooth Low Energy (BLE), GPS, Biometrics</li>
          <li>In-app subscriptions, Apple Pay, Google Pay &amp; Stripe mobile SDKs</li>
        </ul>
        <div
          style={{
            background: "rgba(2, 132, 199, 0.08)",
            padding: 14,
            borderRadius: 8,
            border: "1px solid rgba(2, 132, 199, 0.2)",
          }}
        >
          <strong style={{ color: "#0284c7" }}>Performance Guarantee:</strong> Smooth 60fps
          animations, optimized APK/IPA bundle sizes, and battery-friendly background services.
        </div>
      </>
    ),
  },
  ecommerce: {
    title: "High-Conversion E-Commerce & Storefronts (Magento 2 & WordPress / WooCommerce)",
    content: (
      <>
        <p style={{ marginBottom: 16, color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          We build lightning-fast, high-converting digital storefronts, enterprise{" "}
          <strong>Magento 2 (Adobe Commerce)</strong> implementations, and custom{" "}
          <strong>WordPress / WooCommerce</strong> platforms engineered to process thousands of
          transactions per minute without bottlenecks.
        </p>
        <h5 style={{ color: "#0284c7", marginBottom: 8, fontSize: "0.95rem" }}>
          Key Engineering Deliverables:
        </h5>
        <ul style={{ marginBottom: 20, paddingLeft: 20, color: "#0f172a", fontSize: "0.9rem", lineHeight: 1.8 }}>
          <li>
            <strong>Magento 2 (Adobe Commerce):</strong> Multi-store setups, B2B wholesale pricing
            tiers, ERP catalog sync, Varnish full-page cache &amp; Elasticsearch integration
          </li>
          <li>
            <strong>WordPress &amp; WooCommerce:</strong> Custom plugin architecture, high-performance
            checkout flows, high-concurrency database optimization &amp; secure payment gateways
          </li>
          <li>
            <strong>Headless Commerce:</strong> Next.js App Router, Shopify Plus Storefront API,
            Medusa.js &amp; decoupled frontends
          </li>
          <li>
            <strong>Global Payment Gateways:</strong> Native Stripe, PayPal, Apple Pay, Google Pay,
            Razorpay &amp; multi-currency reconciliation
          </li>
          <li>
            <strong>Inventory &amp; Operations:</strong> Real-time warehouse sync, automated tax
            computation (Avalara), e-way bills &amp; carrier shipping APIs
          </li>
          <li>
            <strong>Conversion Engineering:</strong> Sub-second mobile page loads, automated
            abandoned cart recovery &amp; customer loyalty mechanisms
          </li>
        </ul>
      </>
    ),
  },
  cms: {
    title: "Headless CMS & Content Platform Development",
    content: (
      <>
        <p style={{ marginBottom: 16, color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          Empower your marketing and editorial teams with intuitive, blazing-fast content
          management systems built on modern headless or tailored self-hosted architectures.
        </p>
        <h5 style={{ color: "#0284c7", marginBottom: 8, fontSize: "0.95rem" }}>
          Key Engineering Deliverables:
        </h5>
        <ul style={{ marginBottom: 20, paddingLeft: 20, color: "#0f172a", fontSize: "0.9rem", lineHeight: 1.8 }}>
          <li>Modern Headless CMS setups (Strapi, Sanity, Payload CMS, WordPress REST/GraphQL)</li>
          <li>Multi-language localization (i18n) and multi-region content routing</li>
          <li>Visual page builders and component design system integration</li>
          <li>Automated CDN edge caching (Cloudflare, AWS CloudFront) for sub-second page loads</li>
          <li>Granular editorial permissions, content staging, and audit logging</li>
        </ul>
      </>
    ),
  },
  pos: {
    title: "Mission-Critical Cloud & Hybrid POS Systems",
    content: (
      <>
        <p style={{ marginBottom: 16, color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          Our Point of Sale solutions guarantee zero-downtime operations even during complete
          internet dropouts, with instant hardware synchronization and enterprise multi-store
          control.
        </p>
        <h5 style={{ color: "#0284c7", marginBottom: 8, fontSize: "0.95rem" }}>
          Key Engineering Deliverables:
        </h5>
        <ul style={{ marginBottom: 20, paddingLeft: 20, color: "#0f172a", fontSize: "0.9rem", lineHeight: 1.8 }}>
          <li>
            True Offline Mode: Process cash/card transactions offline; auto-sync when connection
            restores
          </li>
          <li>
            Hardware Drivers: ESC/POS Thermal Printers, 1D/2D Barcode &amp; QR Scanners, RJ11 Cash
            Drawers
          </li>
          <li>
            Handheld Android Terminals: Full compatibility with Sunmi, PAX, and Clover hardware
          </li>
          <li>
            Restaurant Suite: Interactive Visual Table Layout, KOT (Kitchen Order Tickets), Split
            Bills
          </li>
          <li>
            Central Multi-Store Cloud ERP: Inventory transfers, centralized pricing, and staff
            shifts
          </li>
        </ul>
        <div
          style={{
            background: "rgba(2, 132, 199, 0.08)",
            padding: 14,
            borderRadius: 8,
            border: "1px solid rgba(2, 132, 199, 0.2)",
          }}
        >
          <strong style={{ color: "#0284c7" }}>Reliability Benchmark:</strong> 100% transaction
          integrity with zero lost sales during hardware power failures or network loss.
        </div>
      </>
    ),
  },
  cloud: {
    title: "Enterprise Cloud Architecture & DevOps",
    content: (
      <>
        <p style={{ marginBottom: 16, color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          Production-grade cloud infrastructure engineered for auto-scaling, ironclad cybersecurity,
          continuous deployment, and minimal operational overhead.
        </p>
        <h5 style={{ color: "#0284c7", marginBottom: 8, fontSize: "0.95rem" }}>
          Key Engineering Deliverables:
        </h5>
        <ul style={{ marginBottom: 20, paddingLeft: 20, color: "#0f172a", fontSize: "0.9rem", lineHeight: 1.8 }}>
          <li>Infrastructure as Code (Terraform, AWS CloudFormation)</li>
          <li>Containerization &amp; Orchestration with Docker and Kubernetes (EKS/GKE)</li>
          <li>Automated Zero-Downtime CI/CD deployment pipelines (GitHub Actions, GitLab CI)</li>
          <li>Database high-availability replication, auto-failover, and automated off-site backups</li>
          <li>Security hardening, SSL/TLS enforcement, DDoS mitigation, and Cloudflare WAF setup</li>
        </ul>
      </>
    ),
  },
  automation: {
    title: "WhatsApp & Business Workflow Automations",
    content: (
      <>
        <p style={{ marginBottom: 16, color: "#64748b", fontSize: "1rem", lineHeight: 1.6 }}>
          End-to-end WhatsApp Cloud API automations, AI customer support bots, and real-time
          workflow pipelines that eliminate manual tasks and boost repeat sales.
        </p>
        <h5 style={{ color: "#0284c7", marginBottom: 8, fontSize: "0.95rem" }}>
          Key Engineering Deliverables:
        </h5>
        <ul style={{ marginBottom: 20, paddingLeft: 20, color: "#0f172a", fontSize: "0.9rem", lineHeight: 1.8 }}>
          <li>Official WhatsApp Business Cloud API &amp; verified template messaging</li>
          <li>Automated POS/e-commerce order alerts, PDF GST invoices &amp; payment reminders</li>
          <li>AI-powered WhatsApp chatbots for 24/7 order tracking &amp; lead qualification</li>
          <li>Webhook &amp; CRM workflow orchestration (Node.js, n8n, Google Sheets, Razorpay/UPI)</li>
          <li>Automated customer retention, review requests &amp; loyalty campaigns</li>
        </ul>
      </>
    ),
  },
};

interface ServiceModalProps {
  serviceKey: ServiceKey | null;
  onClose: () => void;
}

export default function ServiceModal({ serviceKey, onClose }: ServiceModalProps) {
  useEffect(() => {
    if (serviceKey) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [serviceKey]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const data = serviceKey ? SERVICE_DETAILS[serviceKey] : null;

  return (
    <div
      className={`modal-overlay${data ? " open" : ""}`}
      id="serviceModal"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <button
          type="button"
          className="modal-close-btn"
          id="serviceModalClose"
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
        <h3
          id="modalServiceTitle"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "1.6rem",
            marginBottom: 16,
            color: "var(--text-primary)",
          }}
        >
          {data?.title ?? "Service Architecture"}
        </h3>
        <div id="modalServiceContent">{data?.content}</div>
        <div
          style={{
            marginTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          {serviceKey ? (
            <Link
              href={SERVICE_PAGE_LINKS[serviceKey].href}
              className="btn btn-secondary btn-sm"
              onClick={onClose}
            >
              Explore {SERVICE_PAGE_LINKS[serviceKey].label} &rarr;
            </Link>
          ) : (
            <span />
          )}
          <a href="#contact" className="btn btn-primary btn-sm" onClick={onClose}>
            Consult With Architect &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
