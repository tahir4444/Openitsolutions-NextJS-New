"use client";

import Link from "next/link";
import QRCode from "qrcode";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { ToastProvider, useToast } from "./ToastProvider";

const CARD_CONTACT = {
  primaryPhone: "+91-9212142645",
  primaryPhoneRaw: "+919212142645",
  primaryPhoneHref: "tel:+919212142645",
  secondaryPhone: "+91-9319058952",
  secondaryPhoneRaw: "+919319058952",
  secondaryPhoneHref: "tel:+919319058952",
  email: "connect@openitsolutions.in",
  whatsappBase: "https://wa.me/919212142645",
} as const;

function getCardWhatsAppUrl(text: string): string {
  return `${CARD_CONTACT.whatsappBase}?text=${encodeURIComponent(text)}`;
}

interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  tags: string[];
  accent: "cyan" | "blue" | "purple" | "emerald" | "amber";
  icon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: "website",
    title: "Website Development",
    badge: "Web & E-Commerce",
    description:
      "Fast, SEO-engineered corporate websites, SaaS landing pages, Next.js portals, and Magento 2 / WooCommerce stores.",
    tags: ["Next.js", "React", "E-Commerce"],
    accent: "cyan",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    badge: "iOS & Android",
    description:
      "Cross-platform Flutter & React Native apps and native mobile experiences with offline sync, push alerts, and payments.",
    tags: ["Flutter", "iOS", "Android"],
    accent: "blue",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    id: "custom",
    title: "Custom Software Development",
    badge: "Tailored Systems",
    description:
      "Bespoke ERP, CRM, inventory, billing, and automation platforms engineered around your exact business workflows.",
    tags: ["ERP / CRM", "APIs", "Automation"],
    accent: "purple",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "pos",
    title: "POS Systems",
    badge: "Flagship Specialty",
    description:
      "Cloud & offline-first retail and restaurant Point of Sale with ESC/POS thermal printing, barcode, GST & multi-store sync.",
    tags: ["Retail POS", "Restaurant KDS", "Offline-First"],
    accent: "emerald",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <path d="M6 15h2v2H6z" />
        <path d="M10 15h2v2h-2z" />
        <path d="M14 15h4v2h-4z" />
      </svg>
    ),
  },
  {
    id: "end-to-end",
    title: "End-to-End IT Development",
    badge: "Full Lifecycle",
    description:
      "Complete product delivery from UI/UX architecture and cloud DevOps to security hardening and long-term SLA maintenance.",
    tags: ["Architecture", "Cloud DevOps", "24/7 SLA"],
    accent: "amber",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
];

function buildVCardString(): string {
  const cleanUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${SITE_CONFIG.name}`,
    `ORG:${SITE_CONFIG.name}`,
    "TITLE:End-to-End Software, Web, Mobile & POS Development",
    `TEL;TYPE=WORK,VOICE:${CARD_CONTACT.primaryPhoneRaw}`,
    `TEL;TYPE=CELL,VOICE:${CARD_CONTACT.secondaryPhoneRaw}`,
    `EMAIL;TYPE=WORK,INTERNET:${CARD_CONTACT.email}`,
    `URL:${cleanUrl}`,
    `ADR;TYPE=WORK:;;;;;;${SITE_CONFIG.location}`,
    "NOTE:End-to-end software development, website development, mobile apps, custom software, and smart POS systems (openitsolutions.in).",
    "END:VCARD",
  ].join("\r\n");
}

function DigitalCardInner() {
  const { showNotification } = useToast();
  const [qrOpen, setQrOpen] = useState(false);
  const [qrMode, setQrMode] = useState<"url" | "vcard">("url");
  const [qrSvg, setQrSvg] = useState<string>("");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const cardUrl = useMemo(() => {
    const base = SITE_CONFIG.url.replace(/\/$/, "");
    return `${base}/card`;
  }, []);

  const vCardData = useMemo(() => buildVCardString(), []);

  const activeQrPayload = qrMode === "url" ? cardUrl : vCardData;

  useEffect(() => {
    let cancelled = false;
    QRCode.toString(activeQrPayload, {
      type: "svg",
      width: 240,
      margin: 2,
      errorCorrectionLevel: "M",
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    })
      .then((svg) => {
        if (!cancelled) setQrSvg(svg);
      })
      .catch(() => {
        if (!cancelled) setQrSvg("");
      });
    return () => {
      cancelled = true;
    };
  }, [activeQrPayload]);

  useEffect(() => {
    if (!qrOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQrOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [qrOpen]);

  const handleSaveContact = useCallback(() => {
    const blob = new Blob([vCardData], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Open_IT_Solutions.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotification("Contact card (Open_IT_Solutions.vcf) downloaded!", "success");
  }, [vCardData, showNotification]);

  const copyToClipboard = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedField(label);
        showNotification(`${label} copied to clipboard!`, "success");
        setTimeout(() => setCopiedField(null), 2000);
      } catch {
        showNotification("Unable to copy automatically. Please copy manually.", "error");
      }
    },
    [showNotification]
  );

  const handleShareCard = useCallback(async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : cardUrl;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${SITE_CONFIG.name} — Digital Business Card`,
          text: "Connect with Open IT Solutions for Website, Mobile App, Custom Software & Smart POS Development.",
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }

    await copyToClipboard(shareUrl, "Card link");
  }, [cardUrl, copyToClipboard]);

  const handleDownloadQrSvg = useCallback(() => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      qrMode === "url"
        ? "openitsolutions-card-qr.svg"
        : "openitsolutions-contact-qr.svg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotification("QR code SVG downloaded!", "success");
  }, [qrSvg, qrMode, showNotification]);

  const waGeneralUrl = getCardWhatsAppUrl(
    "Hello Open IT Solutions, I found your Digital Business Card and would like to discuss a project."
  );

  return (
    <div className="dbc-page">
      {/* Minimal Top Bar */}
      <header className="dbc-topbar">
        <div className="dbc-topbar-inner">
          <Link href="/" className="dbc-back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>openitsolutions.in</span>
          </Link>

          <div className="dbc-topbar-actions">
            <button
              type="button"
              className="dbc-icon-pill"
              onClick={() => setQrOpen(true)}
              aria-label="Open QR Code"
              title="Show QR Code"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <path d="M14 14h3v3h-3zM17 17h4v4h-4zM14 20h3" />
              </svg>
              <span>QR Code</span>
            </button>
            <button
              type="button"
              className="dbc-icon-pill"
              onClick={handleShareCard}
              aria-label="Share Digital Card"
              title="Share Card"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
              <span>Share</span>
            </button>
          </div>
        </div>
      </header>

      <main className="dbc-container">
        {/* Hero Digital Business Card */}
        <section className="dbc-hero-card" aria-label="Digital Business Card">
          <div className="dbc-card-banner" />

          <div className="dbc-card-body">
            <div className="dbc-identity-row">
              <div className="dbc-avatar" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="32"
                  height="32"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>

              <div className="dbc-status-badge">
                <span className="status-dot" />
                <span>Available for Projects</span>
              </div>
            </div>

            <div className="dbc-title-block">
              <h1 className="dbc-company-name">{SITE_CONFIG.name}</h1>
              <p className="dbc-company-role">
                End-to-End Software, Web, Mobile App &amp; Smart POS Systems
              </p>
              <p className="dbc-company-bio">
                Full-cycle IT &amp; software engineering partner delivering high-performance
                websites, iOS &amp; Android apps, custom enterprise software, and offline-first POS
                ecosystems.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="dbc-primary-actions">
              <button
                type="button"
                className="btn btn-primary dbc-btn-save"
                onClick={handleSaveContact}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                <span>Save Contact (.vcf)</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary dbc-btn-secondary"
                onClick={() => setQrOpen(true)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <path d="M14 14h3v3h-3zM17 17h4v4h-4zM14 20h3" />
                </svg>
                <span>QR Code</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary dbc-btn-secondary"
                onClick={handleShareCard}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                <span>Share Card</span>
              </button>
            </div>
          </div>
        </section>

        {/* Quick-Action Contact Channels */}
        <section className="dbc-section" aria-label="Quick Contact Actions">
          <div className="dbc-section-header">
            <h2>Quick Connect</h2>
            <span>Tap to reach us directly</span>
          </div>

          <div className="dbc-quick-grid">
            <a href={CARD_CONTACT.primaryPhoneHref} className="dbc-action-tile">
              <div className="dbc-tile-icon dbc-icon-blue">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div className="dbc-tile-content">
                <span className="dbc-tile-label">Call Primary</span>
                <span className="dbc-tile-value">{CARD_CONTACT.primaryPhone}</span>
              </div>
            </a>

            <a href={CARD_CONTACT.secondaryPhoneHref} className="dbc-action-tile">
              <div className="dbc-tile-icon dbc-icon-blue">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div className="dbc-tile-content">
                <span className="dbc-tile-label">Call Secondary</span>
                <span className="dbc-tile-value">{CARD_CONTACT.secondaryPhone}</span>
              </div>
            </a>

            <a
              href={waGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dbc-action-tile"
            >
              <div className="dbc-tile-icon dbc-icon-emerald">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <div className="dbc-tile-content">
                <span className="dbc-tile-label">WhatsApp</span>
                <span className="dbc-tile-value">Instant Chat</span>
              </div>
            </a>

            <a href={`mailto:${CARD_CONTACT.email}`} className="dbc-action-tile">
              <div className="dbc-tile-icon dbc-icon-purple">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="dbc-tile-content">
                <span className="dbc-tile-label">Email</span>
                <span className="dbc-tile-value">{CARD_CONTACT.email}</span>
              </div>
            </a>

            <Link href="/" className="dbc-action-tile">
              <div className="dbc-tile-icon dbc-icon-cyan">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <div className="dbc-tile-content">
                <span className="dbc-tile-label">Website</span>
                <span className="dbc-tile-value">openitsolutions.in</span>
              </div>
            </Link>

            <Link href="/#contact" className="dbc-action-tile">
              <div className="dbc-tile-icon dbc-icon-amber">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <div className="dbc-tile-content">
                <span className="dbc-tile-label">Consultation</span>
                <span className="dbc-tile-value">Request a Quote</span>
              </div>
            </Link>
          </div>

          {/* Info & Quick Copy Strip */}
          <div className="dbc-meta-card">
            <div className="dbc-meta-row">
              <div className="dbc-meta-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{SITE_CONFIG.location} (Global Remote Delivery)</span>
              </div>
              <div className="dbc-meta-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>{SITE_CONFIG.operatingHours}</span>
              </div>
            </div>

            <div className="dbc-copy-row">
              <button
                type="button"
                className="dbc-copy-chip"
                onClick={() => copyToClipboard(CARD_CONTACT.primaryPhone, "Primary phone")}
              >
                <span>{copiedField === "Primary phone" ? "Copied!" : `Copy ${CARD_CONTACT.primaryPhone}`}</span>
              </button>
              <button
                type="button"
                className="dbc-copy-chip"
                onClick={() => copyToClipboard(CARD_CONTACT.secondaryPhone, "Secondary phone")}
              >
                <span>{copiedField === "Secondary phone" ? "Copied!" : `Copy ${CARD_CONTACT.secondaryPhone}`}</span>
              </button>
              <button
                type="button"
                className="dbc-copy-chip"
                onClick={() => copyToClipboard(CARD_CONTACT.email, "Email address")}
              >
                <span>{copiedField === "Email address" ? "Copied!" : "Copy Email"}</span>
              </button>
              <button
                type="button"
                className="dbc-copy-chip"
                onClick={() => copyToClipboard(cardUrl, "Card link")}
              >
                <span>{copiedField === "Card link" ? "Copied!" : "Copy Card URL"}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Services Showcase */}
        <section className="dbc-section" aria-label="Our Services">
          <div className="dbc-section-header">
            <h2>Our Services</h2>
            <span>Tap any service to inquire on WhatsApp</span>
          </div>

          <div className="dbc-services-list">
            {SERVICES.map((service) => {
              const serviceWaUrl = getCardWhatsAppUrl(
                `Hello Open IT Solutions, I'm interested in ${service.title}. Please share more details.`
              );
              return (
                <a
                  key={service.id}
                  href={serviceWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dbc-service-card"
                >
                  <div className={`dbc-service-icon dbc-icon-${service.accent}`}>
                    {service.icon}
                  </div>
                  <div className="dbc-service-body">
                    <div className="dbc-service-top">
                      <h3>{service.title}</h3>
                      <span className="dbc-service-badge">{service.badge}</span>
                    </div>
                    <p>{service.description}</p>
                    <div className="dbc-service-tags">
                      {service.tags.map((tag) => (
                        <span key={tag} className="dbc-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="dbc-service-arrow" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Explore More Links */}
        <section className="dbc-section" aria-label="Resources & Links">
          <div className="dbc-section-header">
            <h2>Explore More</h2>
            <span>Company resources &amp; portfolio</span>
          </div>

          <div className="dbc-links-stack">
            <Link href="/visiting-card" className="dbc-link-row">
              <div>
                <strong>Enterprise Visiting Card (Front &amp; Back)</strong>
                <span>3D preview, 300 DPI PNG export &amp; print PDF</span>
              </div>
              <span className="dbc-row-arrow">&rarr;</span>
            </Link>

            <Link href="/portfolio" className="dbc-link-row">
              <div>
                <strong>Client Portfolio &amp; Case Studies</strong>
                <span>View POS, web &amp; mobile deliverables</span>
              </div>
              <span className="dbc-row-arrow">&rarr;</span>
            </Link>

            <Link href="/profile" className="dbc-link-row">
              <div>
                <strong>Corporate Capability Profile</strong>
                <span>Architecture, SLAs &amp; engineering stack</span>
              </div>
              <span className="dbc-row-arrow">&rarr;</span>
            </Link>

            <a
              href={SITE_CONFIG.pdfProfilePath}
              download="OpenITSolutions_Company_Profile.pdf"
              className="dbc-link-row"
            >
              <div>
                <strong>Download Company Profile (PDF)</strong>
                <span>4-page technical &amp; POS overview</span>
              </div>
              <span className="dbc-row-arrow">&darr;</span>
            </a>

            <Link href="/#contact" className="dbc-link-row">
              <div>
                <strong>Request a Project Quote</strong>
                <span>Get an estimate &amp; technical consultation</span>
              </div>
              <span className="dbc-row-arrow">&rarr;</span>
            </Link>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="dbc-footer">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name} (openitsolutions.in)
          </p>
        </footer>
      </main>

      {/* Interactive QR Code Modal */}
      {qrOpen && (
        <div
          className="dbc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dbc-qr-title"
          onClick={() => setQrOpen(false)}
        >
          <div className="dbc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dbc-modal-header">
              <div>
                <h3 id="dbc-qr-title">Scan to Connect</h3>
                <p>Share {SITE_CONFIG.name} instantly</p>
              </div>
              <button
                type="button"
                className="dbc-modal-close"
                onClick={() => setQrOpen(false)}
                aria-label="Close QR Modal"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="dbc-qr-tabs" role="tablist" aria-label="QR Code Mode">
              <button
                type="button"
                role="tab"
                aria-selected={qrMode === "url"}
                className={`dbc-qr-tab${qrMode === "url" ? " active" : ""}`}
                onClick={() => setQrMode("url")}
              >
                Digital Card URL
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={qrMode === "vcard"}
                className={`dbc-qr-tab${qrMode === "vcard" ? " active" : ""}`}
                onClick={() => setQrMode("vcard")}
              >
                Direct Contact (vCard)
              </button>
            </div>

            <div className="dbc-qr-frame">
              {qrSvg ? (
                <div
                  className="dbc-qr-svg"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
              ) : (
                <div className="dbc-qr-loading">Generating QR...</div>
              )}
              <span className="dbc-qr-caption">
                {qrMode === "url"
                  ? "openitsolutions.in/card"
                  : "Scan with phone camera to add contact directly"}
              </span>
            </div>

            <div className="dbc-modal-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleDownloadQrSvg}
              >
                Download QR (SVG)
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => copyToClipboard(cardUrl, "Card link")}
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DigitalCardClient() {
  return (
    <ToastProvider>
      <DigitalCardInner />
    </ToastProvider>
  );
}
