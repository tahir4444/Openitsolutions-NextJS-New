import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

type PageKey = "home" | "portfolio" | "profile" | "card" | "visitingCard";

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
      "Open IT Solutions delivers end-to-end custom web development, iOS & Android mobile apps, e-commerce platforms, headless CMS, and smart cloud POS systems. Contact: +91-9310046457, openitsolutions26@gmail.com",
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
      "Cloud Software Development",
      "Open IT Solutions",
      "openitsolutions.in",
    ],
    path: "/",
    ogDescription:
      "Custom software engineering, high-performance web platforms, iOS & Android apps, e-commerce, and offline-first cloud POS systems. Call/WhatsApp: +91-9310046457",
  },
  portfolio: {
    title: "Client Portfolio & Engineering Case Studies | Open IT Solutions",
    description:
      "Explore Open IT Solutions client engineering portfolio: Smart POS systems, enterprise Magento 2 & WooCommerce e-commerce, custom web apps, and Flutter mobile platforms. Contact: +91-9310046457, openitsolutions26@gmail.com",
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
      "IT Outsourcing India",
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
          url: `${baseUrl}/assets/icons/apple-touch-icon.png`,
          width: 192,
          height: 192,
          alt: SITE_CONFIG.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cfg.ogTitle || cfg.title,
      description: cfg.ogDescription || cfg.description,
      images: [`${baseUrl}/assets/icons/apple-touch-icon.png`],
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
    image: `${baseUrl}/assets/icons/apple-touch-icon.png`,
    description:
      "Full-cycle software engineering company delivering custom web applications, native & cross-platform mobile apps (iOS & Android), e-commerce, headless CMS, and smart cloud POS systems.",
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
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
  };
}
