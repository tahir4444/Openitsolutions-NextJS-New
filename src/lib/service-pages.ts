import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

export interface ServicePageConfig {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  badge: string;
  headline: string;
  subheadline: string;
  highlights: { title: string; detail: string }[];
  techStack: string[];
  serviceName: string;
}

export const SERVICE_PAGES: Record<
  "pos-software" | "ecommerce-development" | "mobile-app-development" | "custom-software",
  ServicePageConfig
> = {
  "pos-software": {
    slug: "pos-software",
    title: "Smart Cloud & Offline-First POS Software",
    metaTitle: "Smart Cloud & Offline-First POS Software | Open IT Solutions",
    description:
      "Enterprise retail & restaurant Point of Sale (POS) software with offline SQLite sync, ESC/POS thermal printing, barcode scanning, GST billing, and multi-store inventory.",
    keywords: [
      "Smart POS Software",
      "Offline-First POS System",
      "Retail POS Software India",
      "Restaurant KDS POS",
      "ESC/POS Thermal Printing",
      "Multi-Store POS",
    ],
    badge: "FLAGSHIP POS ECOSYSTEM",
    headline: "Offline-First Cloud POS Systems for Retail & Restaurants",
    subheadline:
      "Zero-downtime checkout terminals with local SQLite transaction queues, ESC/POS thermal printer drivers, barcode hardware integration, GST invoicing, and real-time multi-store ERP sync.",
    highlights: [
      {
        title: "100% Offline Resilience",
        detail:
          "Local SQLite ledger queues keep billing, cash drawers, and receipt printing running when internet drops, syncing with cryptographic idempotency on reconnect.",
      },
      {
        title: "ESC/POS & Hardware Ready",
        detail:
          "Native USB, LAN, and Bluetooth support for Star & Epson thermal printers, 1D/2D barcode scanners, weighing scales, and kitchen display systems (KDS).",
      },
      {
        title: "Multi-Store Cloud Sync",
        detail:
          "Centralized inventory transfers, supplier purchase orders, role-based cashier permissions, and real-time P&L telemetry across every outlet.",
      },
      {
        title: "GST & Split Payments",
        detail:
          "Compliant GST tax rules, UPI/QR, card terminal integrations, split tenders, loyalty points, and automated end-of-day Z-reports.",
      },
    ],
    techStack: ["React", "Next.js", "Node.js", "SQLite", "PostgreSQL", "ESC/POS", "Electron", "Flutter"],
    serviceName: "Smart Cloud & Offline-First POS Systems",
  },
  "ecommerce-development": {
    slug: "ecommerce-development",
    title: "E-Commerce & Headless Commerce Development",
    metaTitle: "Enterprise E-Commerce Development (Magento 2, WooCommerce, Next.js) | Open IT Solutions",
    description:
      "High-converting Magento 2, WordPress WooCommerce, Shopify, and Next.js headless e-commerce platforms engineered for speed, SEO, and multi-currency checkout.",
    keywords: [
      "Magento 2 Development",
      "WooCommerce Development",
      "Headless Commerce Next.js",
      "Shopify Storefront API",
      "E-Commerce Development India",
    ],
    badge: "HIGH-VELOCITY COMMERCE",
    headline: "Enterprise E-Commerce & Headless Storefronts",
    subheadline:
      "Custom Magento 2, WooCommerce, Shopify, and Next.js headless commerce engines built for sub-second page loads, high-volume SKU catalogs, and frictionless checkout.",
    highlights: [
      {
        title: "Magento 2 & WooCommerce",
        detail:
          "Custom module development, ERP/POS inventory sync, multi-warehouse shipping rules, and Core Web Vitals performance tuning.",
      },
      {
        title: "Next.js Headless Storefronts",
        detail:
          "Static/edge-rendered storefronts backed by Shopify Storefront API, Stripe, Razorpay, and Algolia instant search.",
      },
      {
        title: "OMNI-Channel POS Sync",
        detail:
          "Real-time stock synchronization between your physical retail POS terminals and online storefront to prevent overselling.",
      },
      {
        title: "Conversion & SEO Engineering",
        detail:
          "Structured Product schema, canonical URLs, 1-click checkout flows, and automated cart recovery.",
      },
    ],
    techStack: ["Next.js", "Magento 2", "WordPress WooCommerce", "Shopify", "Stripe", "Razorpay", "Algolia"],
    serviceName: "E-Commerce & Headless Commerce Development",
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    title: "iOS & Android Mobile App Development",
    metaTitle: "iOS & Android Mobile App Development (Flutter & React Native) | Open IT Solutions",
    description:
      "Cross-platform Flutter, React Native, and native Swift/Kotlin mobile app engineering with offline-first sync, GPS tracking, BLE hardware, and Play Store / App Store launch.",
    keywords: [
      "Flutter App Development",
      "React Native Development",
      "iOS App Development",
      "Android App Development",
      "Mobile App Engineering India",
    ],
    badge: "iOS & ANDROID ENGINEERING",
    headline: "Native & Cross-Platform Mobile Apps Built for Scale",
    subheadline:
      "Production Flutter, React Native, Swift, and Kotlin applications featuring offline-first local storage, real-time GPS, Bluetooth hardware pairing, and end-to-end store publishing.",
    highlights: [
      {
        title: "Flutter & React Native",
        detail:
          "Single codebase delivering 60fps native performance across iOS and Android with custom platform channels where needed.",
      },
      {
        title: "Offline-First & Background Sync",
        detail:
          "Local encrypted storage with automatic conflict resolution for field-force, logistics, and retail companion apps.",
      },
      {
        title: "Hardware, BLE & Payments",
        detail:
          "Bluetooth thermal printers, NFC/QR scanners, Google Maps fleet tracking, push notifications, UPI, Stripe, and in-app purchases.",
      },
      {
        title: "App Store & Play Store Launch",
        detail:
          "Complete handling of signing keys, provisioning profiles, privacy compliance, and store review approvals.",
      },
    ],
    techStack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "SQLite", "Google Maps API"],
    serviceName: "iOS & Android Mobile App Development",
  },
  "custom-software": {
    slug: "custom-software",
    title: "Custom Web & Enterprise Software Development",
    metaTitle: "Custom Web & Enterprise Software Development | Open IT Solutions",
    description:
      "Full-cycle custom web applications, SaaS platforms, ERP/CRM systems, headless CMS, and cloud DevOps infrastructure with 100% source code & IP ownership.",
    keywords: [
      "Custom Software Development",
      "Enterprise Web Applications",
      "SaaS Development",
      "ERP CRM Development",
      "Cloud DevOps Engineering",
    ],
    badge: "FULL-CYCLE ENGINEERING",
    headline: "Bespoke Web Applications, SaaS & Cloud Architecture",
    subheadline:
      "Tailored ERP, CRM, analytics dashboards, headless CMS portals, and API microservices built with React, Next.js, Node.js, and Python FastAPI—with 100% IP ownership.",
    highlights: [
      {
        title: "Modern Web & SaaS Platforms",
        detail:
          "Multi-tenant React and Next.js applications with role-based access control, audit logs, and automated PDF/CSV reporting.",
      },
      {
        title: "High-Throughput APIs",
        detail:
          "Node.js, TypeScript, and Python FastAPI backends backed by PostgreSQL, Redis, and clean OpenAPI contracts.",
      },
      {
        title: "Headless CMS & Portals",
        detail:
          "Strapi, Sanity, Payload, and enterprise WordPress architectures that empower marketing teams without sacrificing speed.",
      },
      {
        title: "Cloud, DevOps & 100% IP",
        detail:
          "AWS, GCP, Cloudflare, Docker, and CI/CD pipelines with full Git repository ownership and zero vendor lock-in.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "Python FastAPI", "PostgreSQL", "Docker", "Cloudflare"],
    serviceName: "Custom Web & Enterprise Software Development",
  },
};

export function buildServicePageMetadata(
  key: keyof typeof SERVICE_PAGES
): Metadata {
  const cfg = SERVICE_PAGES[key];
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const canonicalUrl = `${baseUrl}/${cfg.slug}`;

  return {
    title: cfg.metaTitle,
    description: cfg.description,
    keywords: cfg.keywords,
    authors: [{ name: SITE_CONFIG.name }],
    robots: { index: true, follow: true },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: cfg.metaTitle,
      description: cfg.description,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: `${baseUrl}/assets/og-banner.png`,
          width: 1200,
          height: 630,
          alt: cfg.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cfg.metaTitle,
      description: cfg.description,
      images: [`${baseUrl}/assets/og-banner.png`],
    },
  };
}
