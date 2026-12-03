"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "oits_dpdp_consent_v1";
const CONSENT_EVENT = "oits-consent-change";
export const OPEN_COOKIE_SETTINGS_EVENT = "oits-open-cookie-settings";

type ConsentState = "loading" | "unset" | "essential" | "accepted";

interface StoredConsent {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

function subscribeConsent(callback: () => void): () => void {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function isGpcEnabled(): boolean {
  try {
    return Boolean(
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
    );
  } catch {
    return false;
  }
}

function getClientConsent(): ConsentState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return isGpcEnabled() ? "essential" : "unset";
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    return parsed.analytics ? "accepted" : "essential";
  } catch {
    return "unset";
  }
}

function getServerConsent(): ConsentState {
  return "loading";
}

function saveConsent(analytics: boolean) {
  const payload: StoredConsent = {
    essential: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export default function CookieConsent({
  gaMeasurementId,
}: {
  gaMeasurementId?: string;
}) {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getClientConsent,
    getServerConsent
  );
  const [manageOpen, setManageOpen] = useState(false);
  const [forceOpen, setForceOpen] = useState(false);
  const [analyticsChecked, setAnalyticsChecked] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setAnalyticsChecked(getClientConsent() === "accepted");
      setManageOpen(true);
      setForceOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen);
  }, []);

  const showBanner = consent === "unset" || forceOpen;

  const handleAcceptAll = () => {
    saveConsent(true);
    setForceOpen(false);
    setManageOpen(false);
  };

  const handleEssentialOnly = () => {
    saveConsent(false);
    setForceOpen(false);
    setManageOpen(false);
  };

  const handleSaveCustom = () => {
    saveConsent(analyticsChecked);
    setForceOpen(false);
    setManageOpen(false);
  };

  return (
    <>
      {gaMeasurementId && consent === "accepted" ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaMeasurementId}');`}
          </Script>
        </>
      ) : null}

      {showBanner ? (
        <aside
          role="dialog"
          aria-live="polite"
          aria-label="Cookie and DPDP Privacy Consent"
          style={{
            position: "fixed",
            left: 16,
            right: 16,
            bottom: 16,
            zIndex: 9999,
            maxWidth: 540,
            margin: "0 auto",
            background: "#0f172a",
            color: "#f8fafc",
            border: "1px solid rgba(56, 189, 248, 0.35)",
            borderRadius: 16,
            padding: "18px 20px",
            boxShadow: "0 20px 45px rgba(2, 6, 23, 0.45)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              marginBottom: 8,
            }}
          >
            <strong style={{ fontSize: "0.95rem", color: "#ffffff" }}>
              Cookies &amp; DPDP Privacy Notice
            </strong>
            {forceOpen ? (
              <button
                type="button"
                aria-label="Close cookie preferences"
                onClick={() => {
                  setForceOpen(false);
                  setManageOpen(false);
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#94a3b8",
                  fontSize: "1.2rem",
                  cursor: "pointer",
                  lineHeight: 1,
                }}
              >
                &times;
              </button>
            ) : null}
          </div>

          <p
            style={{
              fontSize: "0.84rem",
              lineHeight: 1.55,
              color: "#cbd5e1",
              margin: "0 0 12px",
            }}
          >
            We use strictly necessary cookies (CSRF security) and optional analytics cookies. Under{" "}
            <strong>India&apos;s DPDP Act, 2023</strong> and <strong>EU/UK GDPR &amp; ePrivacy</strong>,
            non-essential cookies stay off unless you consent, and you may withdraw consent anytime.{" "}
            <Link
              href="/privacy-policy"
              style={{ color: "#38bdf8", textDecoration: "underline" }}
            >
              Privacy, DPDP &amp; GDPR Policy
            </Link>
          </p>

          {manageOpen ? (
            <div
              style={{
                background: "rgba(30, 41, 59, 0.85)",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                borderRadius: 10,
                padding: "12px 14px",
                marginBottom: 14,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                fontSize: "0.82rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 700, color: "#f8fafc" }}>Strictly Necessary</div>
                  <div style={{ color: "#94a3b8" }}>
                    CSRF security token (`oits_csrf_token`) for form protection.
                  </div>
                </div>
                <span style={{ color: "#34d399", fontWeight: 700, whiteSpace: "nowrap" }}>
                  Always On
                </span>
              </div>
              <label
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  cursor: "pointer",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: "#f8fafc" }}>Analytics &amp; Telemetry</div>
                  <div style={{ color: "#94a3b8" }}>
                    Optional Google Analytics usage metrics (disabled by default).
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsChecked}
                  onChange={(e) => setAnalyticsChecked(e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: "#2563eb", cursor: "pointer" }}
                />
              </label>
            </div>
          ) : null}

          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              justifyContent: "flex-end",
            }}
          >
            <button
              type="button"
              onClick={handleEssentialOnly}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                border: "1px solid #475569",
                background: "#1e293b",
                color: "#ffffff",
                fontSize: "0.82rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Reject Non-Essential
            </button>
            {manageOpen ? (
              <button
                type="button"
                onClick={handleSaveCustom}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "1px solid #38bdf8",
                  background: "rgba(56, 189, 248, 0.14)",
                  color: "#38bdf8",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAnalyticsChecked(consent === "accepted");
                  setManageOpen(true);
                }}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "1px solid rgba(148, 163, 184, 0.4)",
                  background: "rgba(255, 255, 255, 0.06)",
                  color: "#cbd5e1",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Manage
              </button>
            )}
            <button
              type="button"
              onClick={handleAcceptAll}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                border: "none",
                background: "#2563eb",
                color: "#ffffff",
                fontSize: "0.82rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Accept All
            </button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
