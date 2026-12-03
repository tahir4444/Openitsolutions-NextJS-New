"use client";

import Link from "next/link";
import QRCode from "qrcode";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CARD_CONTACT, SITE_CONFIG } from "@/lib/site-config";
import { ToastProvider, useToast } from "./ToastProvider";

const VC_INFO = {
  company: SITE_CONFIG.name,
  domain: "openitsolutions.in",
  tagline: "ENTERPRISE SOFTWARE & SMART POS",
  primaryPhone: CARD_CONTACT.primaryPhone,
  secondaryPhone: CARD_CONTACT.secondaryPhone,
  email: CARD_CONTACT.email,
  location: "India • Global Remote Delivery",
  services: [
    "Website Development",
    "Mobile App Development",
    "Custom Software",
    "POS Systems",
    "End-to-End IT Solutions",
  ],
} as const;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function VisitingCardInner() {
  const { showNotification } = useToast();
  const [flipped, setFlipped] = useState(false);
  const [viewMode, setViewMode] = useState<"flip" | "split">("flip");
  const [qrSvg, setQrSvg] = useState<string>("");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [exporting, setExporting] = useState<"front" | "back" | null>(null);

  const cardUrl = useMemo(() => {
    const base = SITE_CONFIG.url.replace(/\/$/, "");
    return `${base}/card`;
  }, []);

  useEffect(() => {
    let cancelled = false;

    QRCode.toString(cardUrl, {
      type: "svg",
      width: 180,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then((svg) => {
        if (!cancelled) setQrSvg(svg);
      })
      .catch(() => {
        if (!cancelled) setQrSvg("");
      });

    QRCode.toDataURL(cardUrl, {
      width: 260,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl("");
      });

    return () => {
      cancelled = true;
    };
  }, [cardUrl]);

  const exportSidePng = useCallback(
    async (side: "front" | "back") => {
      setExporting(side);
      try {
        const width = 1050;
        const height = 600;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context unavailable");

        if (side === "front") {
          const bgGrad = ctx.createLinearGradient(0, 0, width, height);
          bgGrad.addColorStop(0, "#0b1120");
          bgGrad.addColorStop(0.55, "#0f172a");
          bgGrad.addColorStop(1, "#1e293b");
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, width, height);

          // Subtle top accent bar
          const barGrad = ctx.createLinearGradient(0, 0, width, 0);
          barGrad.addColorStop(0, "#0284c7");
          barGrad.addColorStop(0.6, "#2563eb");
          barGrad.addColorStop(1, "#4f46e5");
          ctx.fillStyle = barGrad;
          ctx.fillRect(0, 0, width, 10);

          // Ambient corner glow
          const glow = ctx.createRadialGradient(width - 120, 120, 20, width - 120, 120, 360);
          glow.addColorStop(0, "rgba(37, 99, 235, 0.24)");
          glow.addColorStop(1, "rgba(37, 99, 235, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, width, height);

          // Logo container
          ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
          drawRoundedRect(ctx, 76, 82, 92, 92, 22);
          ctx.fill();
          ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
          ctx.lineWidth = 2;
          ctx.stroke();

          // Code brackets inside logo
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 6;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(110, 110);
          ctx.lineTo(94, 128);
          ctx.lineTo(110, 146);
          ctx.moveTo(134, 110);
          ctx.lineTo(150, 128);
          ctx.lineTo(134, 146);
          ctx.stroke();

          // Company name
          ctx.fillStyle = "#ffffff";
          ctx.font = "800 54px Outfit, Plus Jakarta Sans, sans-serif";
          ctx.fillText(VC_INFO.company, 76, 265);

          // Tagline
          ctx.fillStyle = "#38bdf8";
          ctx.font = "700 22px JetBrains Mono, monospace";
          ctx.fillText(VC_INFO.tagline, 76, 312);

          // Divider
          ctx.fillStyle = "rgba(148, 163, 184, 0.25)";
          ctx.fillRect(76, 355, 340, 2);

          // Services summary
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "500 22px Plus Jakarta Sans, sans-serif";
          ctx.fillText("Websites  •  Mobile Apps  •  Custom Software  •  POS Systems", 76, 405);

          // Bottom row
          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 22px JetBrains Mono, monospace";
          ctx.fillText(VC_INFO.domain, 76, 520);

          ctx.fillStyle = "#64748b";
          ctx.font = "500 20px Plus Jakarta Sans, sans-serif";
          ctx.textAlign = "right";
          ctx.fillText(VC_INFO.location, width - 76, 520);
          ctx.textAlign = "left";
        } else {
          // Back side: crisp white enterprise layout
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);

          // Top accent stripe
          const barGrad = ctx.createLinearGradient(0, 0, width, 0);
          barGrad.addColorStop(0, "#0284c7");
          barGrad.addColorStop(1, "#4f46e5");
          ctx.fillStyle = barGrad;
          ctx.fillRect(0, 0, width, 10);

          // Left column: Brand & Contact
          ctx.fillStyle = "#0f172a";
          ctx.font = "800 38px Outfit, Plus Jakarta Sans, sans-serif";
          ctx.fillText(VC_INFO.company, 72, 105);

          ctx.fillStyle = "#2563eb";
          ctx.font = "600 20px Plus Jakarta Sans, sans-serif";
          ctx.fillText("End-to-End Software & POS Engineering", 72, 142);

          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(72, 172, 560, 2);

          const rows = [
            { label: "PHONE", value: `${VC_INFO.primaryPhone}  /  ${VC_INFO.secondaryPhone}` },
            { label: "EMAIL", value: VC_INFO.email },
            { label: "WEB", value: `https://${VC_INFO.domain}` },
            { label: "HQ", value: VC_INFO.location },
          ];

          rows.forEach((row, idx) => {
            const y = 232 + idx * 62;
            ctx.fillStyle = "#64748b";
            ctx.font = "700 16px JetBrains Mono, monospace";
            ctx.fillText(row.label, 72, y);

            ctx.fillStyle = "#0f172a";
            ctx.font = "600 24px Plus Jakarta Sans, sans-serif";
            ctx.fillText(row.value, 170, y);
          });

          // Services footer strip
          ctx.fillStyle = "#f1f5f9";
          drawRoundedRect(ctx, 72, 488, 600, 52, 12);
          ctx.fill();
          ctx.fillStyle = "#334155";
          ctx.font = "600 18px Plus Jakarta Sans, sans-serif";
          ctx.fillText("Web  •  iOS & Android  •  Custom ERP/CRM  •  Cloud & Offline POS", 94, 520);

          // Right column: QR Code box
          ctx.fillStyle = "#f8fafc";
          drawRoundedRect(ctx, 724, 118, 254, 326, 20);
          ctx.fill();
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 2;
          ctx.stroke();

          if (qrDataUrl) {
            const qrImg = await loadImage(qrDataUrl);
            ctx.drawImage(qrImg, 751, 144, 200, 200);
          }

          ctx.fillStyle = "#0f172a";
          ctx.font = "700 18px JetBrains Mono, monospace";
          ctx.textAlign = "center";
          ctx.fillText("SCAN FOR", 851, 384);
          ctx.fillStyle = "#2563eb";
          ctx.font = "700 18px JetBrains Mono, monospace";
          ctx.fillText("DIGITAL CARD", 851, 412);
          ctx.textAlign = "left";
        }

        const pngUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = `Open_IT_Solutions_Visiting_Card_${side.toUpperCase()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification(`Exported ${side} visiting card (1050×600 PNG)!`, "success");
      } catch {
        showNotification("Could not export PNG. Please try again.", "error");
      } finally {
        setExporting(null);
      }
    },
    [qrDataUrl, showNotification]
  );

  const renderFrontCard = () => (
    <div className="vc-card-face vc-front">
      <div className="vc-front-bar" />
      <div className="vc-front-glow" />
      <div className="vc-front-top">
        <div className="vc-front-logo">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            width="28"
            height="28"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
        <span className="vc-front-chip">ENTERPRISE IT</span>
      </div>

      <div className="vc-front-center">
        <h2>{VC_INFO.company}</h2>
        <p className="vc-front-tagline">{VC_INFO.tagline}</p>
        <div className="vc-front-divider" />
        <p className="vc-front-services">
          Websites &bull; Mobile Apps &bull; Custom Software &bull; POS Systems
        </p>
      </div>

      <div className="vc-front-bottom">
        <span className="vc-front-domain">{VC_INFO.domain}</span>
        <span className="vc-front-loc">{VC_INFO.location}</span>
      </div>
    </div>
  );

  const renderBackCard = () => (
    <div className="vc-card-face vc-back">
      <div className="vc-front-bar" />
      <div className="vc-back-grid">
        <div className="vc-back-left">
          <div className="vc-back-header">
            <h3>{VC_INFO.company}</h3>
            <p>End-to-End Software &amp; POS Engineering</p>
          </div>

          <div className="vc-back-rows">
            <div className="vc-back-row">
              <span className="vc-row-label">PHONE</span>
              <span className="vc-row-value">
                {VC_INFO.primaryPhone} / {VC_INFO.secondaryPhone}
              </span>
            </div>
            <div className="vc-back-row">
              <span className="vc-row-label">EMAIL</span>
              <span className="vc-row-value">{VC_INFO.email}</span>
            </div>
            <div className="vc-back-row">
              <span className="vc-row-label">WEB</span>
              <span className="vc-row-value">https://{VC_INFO.domain}</span>
            </div>
            <div className="vc-back-row">
              <span className="vc-row-label">HQ</span>
              <span className="vc-row-value">{VC_INFO.location}</span>
            </div>
          </div>

          <div className="vc-back-strip">
            Web &bull; iOS &amp; Android &bull; Custom ERP/CRM &bull; Cloud &amp; Offline POS
          </div>
        </div>

        <div className="vc-back-qr-box">
          {qrSvg ? (
            <div
              className="vc-back-qr-svg"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
          ) : (
            <div className="vc-back-qr-placeholder">QR</div>
          )}
          <span className="vc-qr-label-top">SCAN FOR</span>
          <span className="vc-qr-label-bottom">DIGITAL CARD</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="vc-page">
      <header className="dbc-topbar no-print">
        <div className="dbc-topbar-inner vc-topbar-inner">
          <Link href="/card" className="dbc-back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>Digital Card</span>
          </Link>

          <div className="dbc-topbar-actions">
            <Link href="/" className="dbc-icon-pill">
              <span>Website</span>
            </Link>
            <button
              type="button"
              className="dbc-icon-pill"
              onClick={() => window.print()}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      </header>

      <main className="vc-container">
        <div className="vc-intro no-print">
          <span className="vc-badge">3.5&quot; &times; 2&quot; CR80 Print-Ready Specification</span>
          <h1>Enterprise Visiting Card</h1>
          <p>
            Interactive Front &amp; Back corporate visiting card for{" "}
            <strong>{VC_INFO.company}</strong>. Flip to inspect both sides, export 300 DPI PNGs
            (1050&times;600), or print directly to PDF.
          </p>

          <div className="vc-controls">
            <div className="vc-mode-switch" role="tablist" aria-label="View Mode">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "flip"}
                className={`vc-mode-btn${viewMode === "flip" ? " active" : ""}`}
                onClick={() => setViewMode("flip")}
              >
                3D Interactive Flip
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "split"}
                className={`vc-mode-btn${viewMode === "split" ? " active" : ""}`}
                onClick={() => setViewMode("split")}
              >
                Front &amp; Back Side-by-Side
              </button>
            </div>

            {viewMode === "flip" && (
              <button
                type="button"
                className="btn btn-secondary vc-flip-btn"
                onClick={() => setFlipped((prev) => !prev)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="17 1 21 5 17 9" />
                  <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                  <polyline points="7 23 3 19 7 15" />
                  <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                </svg>
                <span>{flipped ? "Show Front" : "Flip to Back"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Card Stage */}
        {viewMode === "flip" ? (
          <div className="vc-stage no-print">
            <div
              className={`vc-flip-wrapper${flipped ? " is-flipped" : ""}`}
              onClick={() => setFlipped((prev) => !prev)}
              role="button"
              tabIndex={0}
              aria-label="Flip visiting card"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((prev) => !prev);
                }
              }}
            >
              <div className="vc-flip-side vc-flip-front">{renderFrontCard()}</div>
              <div className="vc-flip-side vc-flip-back">{renderBackCard()}</div>
            </div>
            <p className="vc-stage-hint">Click or tap the card to flip between Front &amp; Back</p>
          </div>
        ) : (
          <div className="vc-split-grid no-print">
            <div className="vc-split-item">
              <span className="vc-side-label">FRONT</span>
              <div className="vc-static-frame">{renderFrontCard()}</div>
            </div>
            <div className="vc-split-item">
              <span className="vc-side-label">BACK</span>
              <div className="vc-static-frame">{renderBackCard()}</div>
            </div>
          </div>
        )}

        {/* Print-only layout (always renders both sides cleanly) */}
        <div className="vc-print-sheet print-only">
          <div className="vc-print-card">{renderFrontCard()}</div>
          <div className="vc-print-card">{renderBackCard()}</div>
        </div>

        {/* Export Actions */}
        <div className="vc-export-bar no-print">
          <button
            type="button"
            className="btn btn-primary"
            disabled={exporting !== null}
            onClick={() => exportSidePng("front")}
          >
            {exporting === "front" ? "Exporting..." : "Download Front (300 DPI PNG)"}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={exporting !== null}
            onClick={() => exportSidePng("back")}
          >
            {exporting === "back" ? "Exporting..." : "Download Back (300 DPI PNG)"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            Print / Save PDF
          </button>
        </div>
      </main>
    </div>
  );
}

export default function VisitingCardClient() {
  return (
    <ToastProvider>
      <VisitingCardInner />
    </ToastProvider>
  );
}
