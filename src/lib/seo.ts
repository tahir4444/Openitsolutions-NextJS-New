import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

type PageKey =
  | "home"
  | "portfolio"
  | "profile"
  | "card"
  | "visitingCard"
  | "privacyPolicy"
  | "terms";

interface PageMetaConfig {
  title: string;
  description: string;
  keywords: string[];
  path: string;
  ogTitle?: string;
  ogDescription?: string;
}

const PAGE_METADATA: Record<PageKey, PageMetaConfig> = {
  home: {
    title: "Open IT Solutions | End-to-End Software, Web, Mobile App & POS Systems",
    description:
      "Open IT Solutions delivers end-to-end custom web development, iOS & Android mobile apps, e-commerce platforms, headless CMS, and smart cloud POS systems. Contact: +91-9212142645, contact@openitsolutions.in",
    keywords: [
      "End-to-End Software Development",
      "Custom Web Development",
      "Android App Development",
      "iOS App Development",
      "Flutter App Development",
      "E-Commerce Development",
      "Headless CMS Development",
      "POS Systems",
      "Point of Sale Software",
      "WhatsApp Business API Automation",
      "Workflow Automation",
      "Cloud Software Development",
      "Open IT Solutions",
      "openitsolutions.in",
    ],
    path: "/",
    ogDescription:
      "Custom software engineering, high-performance web platforms, iOS & Android apps, e-commerce, and offline-first cloud POS systems. Call/WhatsApp: +91-9212142645",
  },
  portfolio: {
    title: "Client Portfolio & Engineering Case Studies | Open IT Solutions",
    description:
      "Explore Open IT Solutions client engineering portfolio: Smart POS systems, enterprise Magento 2 & WooCommerce e-commerce, custom web apps, and Flutter mobile platforms. Contact: +91-9212142645, contact@openitsolutions.in",
    keywords: [
      "Software Portfolio",
      "Case Studies",
      "POS Software Showcase",
      "Magento 2 Development",
      "WooCommerce Development",
      "Custom Web Apps",
      "Flutter Apps",
      "Open IT Solutions",
    ],
    path: "/portfolio",
    ogDescription:
      "Explore verified enterprise deliverables across offline POS, Magento 2, WooCommerce, web portals, and mobile apps.",
  },
  profile: {
    title: "Company Profile & Technical Capabilities | Open IT Solutions",
    description:
      "Corporate and technical capability profile of Open IT Solutions. Discover our engineering track record, custom web applications, iOS/Android mobile apps, and flagship cloud/offline POS ecosystems.",
    keywords: [
      "Open IT Solutions Profile",
      "Software Engineering Capabilities",
      "Enterprise Web Development",
      "Cloud POS Systems",
      "Mobile App Engineering",
      "SaaS Product Engineering",
      "Technical Whitepaper",
    ],
    path: "/profile",
    ogDescription:
      "Explore our proven engineering track record, enterprise web apps, mobile systems, and flagship offline-ready POS architectures.",
  },
  card: {
    title: "Digital Business Card | Open IT Solutions (openitsolutions.in)",
    description:
      "Connect instantly with Open IT Solutions — save our contact (vCard), scan the QR code, or reach out via Call, WhatsApp, or Email for Website, Mobile App, Custom Software, and POS Systems.",
    keywords: [
      "Open IT Solutions",
      "openitsolutions.in",
      "Digital Business Card",
      "Software Development India",
      "Website Development",
      "Mobile App Development",
      "POS Systems",
      "Custom Software Development",
    ],
    path: "/card",
    ogDescription:
      "One-tap contact card for Open IT Solutions — End-to-End Software, Web, Mobile Apps & Smart POS Systems.",
  },
  visitingCard: {
    title: "Enterprise Visiting Card | Open IT Solutions (openitsolutions.in)",
    description:
      "Print-ready, 300 DPI enterprise visiting card for Open IT Solutions — interactive Front & Back preview, PNG export, and PDF print layout.",
    keywords: [
      "Open IT Solutions",
      "openitsolutions.in",
      "Visiting Card",
      "Enterprise Business Card",
      "Software Development India",
      "POS Systems",
    ],
    path: "/visiting-card",
    ogDescription:
      "Enterprise-grade Front & Back visiting card for Open IT Solutions with 300 DPI PNG download and QR code.",
  },
  privacyPolicy: {
    title: "Privacy Policy | Open IT Solutions",
    description:
      "Privacy Policy for Open IT Solutions (openitsolutions.in): how we collect, protect, and process project inquiry data under strict NDA and privacy standards.",
    keywords: [
      "Open IT Solutions Privacy Policy",
      "Data Protection",
      "NDA Policy",
      "openitsolutions.in",
    ],
    path: "/privacy-policy",
    ogDescription:
      "Learn how Open IT Solutions safeguards client inquiries, project specifications, and personal data.",
  },
  terms: {
    title: "Terms of Engagement & IP Guarantee | Open IT Solutions",
    description:
      "Terms of Engagement, 100% Intellectual Property ownership guarantee, SLA maintenance, and security standards at Open IT Solutions.",
    keywords: [
      "Open IT Solutions Terms",
      "Terms of Engagement",
      "IP Ownership Guarantee",
      "Software SLA",
      "openitsolutions.in",
    ],
    path: "/terms",
    ogDescription:
      "100% source code & IP ownership, transparent sprint milestones, and enterprise SLA terms at Open IT Solutions.",
  },
};

export function buildPageMetadata(key: PageKey): Metadata {
  const cfg = PAGE_METADATA[key];
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const canonicalUrl = cfg.path === "/" ? `${baseUrl}/` : `${baseUrl}${cfg.path}`;

  return {
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    authors: [{ name: SITE_CONFIG.name }],
    robots: { index: true, follow: true },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: cfg.ogTitle || cfg.title,
      description: cfg.ogDescription || cfg.description,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: `${baseUrl}/assets/og-banner.png`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — Enterprise Software, Web, Mobile Apps & Smart POS Systems`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cfg.ogTitle || cfg.title,
      description: cfg.ogDescription || cfg.description,
      images: [`${baseUrl}/assets/og-banner.png`],
    },
  };
}

export function getWebSiteJsonLd() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    alternateName: "openitsolutions.in",
    url: `${baseUrl}/`,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: `${baseUrl}/`,
    },
  };
}

export function getGlobalJsonLd() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.name,
    url: `${baseUrl}/`,
    logo: `${baseUrl}/assets/icons/favicon.svg`,
    image: `${baseUrl}/assets/og-banner.png`,
    description:
      "Full-cycle software engineering company delivering custom web applications, native & cross-platform mobile apps (iOS & Android), e-commerce, headless CMS, and smart cloud POS systems.",
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.streetAddress,
      addressLocality: SITE_CONFIG.addressLocality,
      addressRegion: SITE_CONFIG.addressRegion,
      postalCode: SITE_CONFIG.postalCode,
      addressCountry: SITE_CONFIG.addressCountry,
    },
    areaServed: ["IN", "US", "AE", "GB", "Worldwide"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software Engineering & POS Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Smart Cloud & Offline-First POS Systems",
            description:
              "Retail & restaurant Point of Sale with ESC/POS thermal printing, barcode scanning, GST billing, and multi-store sync.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Web Application Development",
            description:
              "Scalable React, Next.js, Node.js, and Python FastAPI web platforms, SaaS dashboards, and enterprise portals.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "iOS & Android Mobile App Development",
            description:
              "Cross-platform Flutter & React Native and native Swift/Kotlin mobile applications with offline sync and payment integrations.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-Commerce & Headless Commerce",
            description:
              "Enterprise Magento 2, WordPress WooCommerce, Shopify, and headless Next.js storefronts.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Enterprise Cloud & DevOps",
            description:
              "AWS, GCP, Cloudflare, Docker, Kubernetes, CI/CD pipelines, and security hardening.",
          },
        },
      ],
    },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does it take to build an MVP web, mobile, or POS application?",
    answer:
      "A production-ready Startup MVP typically takes 4 to 6 weeks using our agile sprint framework. Larger multi-location POS deployments or complex enterprise marketplaces generally range between 8 and 14 weeks with bi-weekly live staging releases.",
  },
  {
    question: "Do we own 100% of the source code and intellectual property?",
    answer:
      "Yes, unconditionally. Every client receives full repository ownership (GitHub/GitLab), intellectual property rights, cloud accounts, and clean architectural documentation with zero vendor lock-in or recurring licensing fees.",
  },
  {
    question: "How does offline mode work when the store loses internet connection?",
    answer:
      "We use a local SQLite transaction queue inside the POS terminal. When your internet goes down, cashiers can keep scanning, billing, and printing receipts normally. Once Wi-Fi or LAN reconnects, the system syncs all offline bills to the cloud with duplicate-safe checks so no orders are lost or double-counted.",
  },
  {
    question: "Do you assist with Google Play Store & Apple App Store submission?",
    answer:
      "Yes, end-to-end. We configure developer credentials, bundle identifiers, provisioning profiles, privacy policy compliance, app screenshots, and in-app purchase setups, handling the entire review process until your app is live and publicly downloadable.",
  },
  {
    question: "What post-launch warranty and SLA support do you provide?",
    answer:
      "Every delivered project includes a complimentary 60-day bug warranty. For ongoing production environments, we provide comprehensive SLA maintenance plans covering 24/7 server monitoring, OS security patches, database backups, and dedicated engineer response within 1 hour.",
  },
];

export function getFaqJsonLd(items: readonly FaqItem[] = FAQ_ITEMS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getBreadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${baseUrl}/` : `${baseUrl}${item.path}`,
    })),
  };
}
