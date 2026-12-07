"use client";

import { useMemo, useState } from "react";
import { useToast } from "./ToastProvider";

export type PlatformKey = "web" | "mobile" | "ecommerce" | "pos" | "enterprise";
type TierKey = "mvp" | "growth" | "enterprise";
type FeatureKey = "auth" | "payments" | "realtime" | "hardware" | "cms" | "analytics";

const ESTIMATOR_DATA = {
  platforms: {
    web: { name: "Custom Web Application", basePrice: 22000, baseWeeks: 4 },
    mobile: { name: "iOS & Android Mobile App", basePrice: 38000, baseWeeks: 6 },
    ecommerce: { name: "E-Commerce Platform", basePrice: 28000, baseWeeks: 5 },
    pos: { name: "Smart POS System & Hardware", basePrice: 35000, baseWeeks: 6 },
    enterprise: { name: "Enterprise Cloud Suite", basePrice: 65000, baseWeeks: 8 },
  },
  tiers: {
    mvp: { name: "Startup MVP", multiplier: 1.0, weeksAdd: 0 },
    growth: { name: "Growth Business", multiplier: 1.4, weeksAdd: 3 },
    enterprise: { name: "Enterprise Multi-Location", multiplier: 2.0, weeksAdd: 6 },
  },
  features: {
    auth: { name: "Auth & RBAC Roles", price: 4000, weeks: 1 },
    payments: { name: "Payments / POS Terminal Sync", price: 5000, weeks: 1 },
    realtime: { name: "Realtime Sync & WebSockets", price: 8000, weeks: 2 },
    hardware: { name: "Thermal Printers & Barcodes", price: 10000, weeks: 2 },
    cms: { name: "Headless CMS Integration", price: 6000, weeks: 1 },
    analytics: { name: "AI & Telemetry Analytics", price: 9000, weeks: 2 },
  },
} as const;

export interface EstimateTransferPayload {
  platform: PlatformKey;
  subject: string;
  message: string;
}

interface CostEstimatorProps {
  onTransferToQuote: (payload: EstimateTransferPayload) => void;
}

export default function CostEstimator({ onTransferToQuote }: CostEstimatorProps) {
  const { showNotification } = useToast();
  const [currentPlatform, setCurrentPlatform] = useState<PlatformKey>("web");
  const [currentTier, setCurrentTier] = useState<TierKey>("mvp");
  const [selectedFeatures, setSelectedFeatures] = useState<Set<FeatureKey>>(
    () => new Set<FeatureKey>(["auth", "payments"])
  );

  const estimate = useMemo(() => {
    const platform = ESTIMATOR_DATA.platforms[currentPlatform];
    const tier = ESTIMATOR_DATA.tiers[currentTier];

    let featureTotal = 0;
    let featureWeeks = 0;
    selectedFeatures.forEach((key) => {
      const feat = ESTIMATOR_DATA.features[key];
      featureTotal += feat.price;
      featureWeeks += feat.weeks;
    });

    const rawCost = (platform.basePrice + featureTotal) * tier.multiplier;
    const minPrice = Math.round((rawCost * 0.9) / 1000) * 1000;
    const maxPrice = Math.round((rawCost * 1.2) / 1000) * 1000;

    const totalWeeks = Math.max(
      3,
      Math.round(platform.baseWeeks + featureWeeks + tier.weeksAdd)
    );
    const minWeeks = Math.max(2, totalWeeks - 1);
    const maxWeeks = totalWeeks + 2;

    return {
      priceRange: `₹${minPrice.toLocaleString("en-IN")} - ₹${maxPrice.toLocaleString("en-IN")}`,
      timelineRange: `${minWeeks} - ${maxWeeks} Weeks`,
      platformName: platform.name,
      tierName: tier.name,
      featuresCount: selectedFeatures.size,
    };
  }, [currentPlatform, currentTier, selectedFeatures]);

  const toggleFeature = (key: FeatureKey) => {
    setSelectedFeatures((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleTransfer = () => {
    const featureList = Array.from(selectedFeatures)
      .map((f) => ESTIMATOR_DATA.features[f].name)
      .join(", ");

    const subject = `${estimate.platformName} (${estimate.tierName}) - Proposal Request`;
    const message = `Hi Open IT Solutions Team,\n\nI am interested in developing a ${estimate.platformName} (${estimate.tierName}).\nSelected Add-ons: ${featureList || "Standard"}.\nEstimated timeline: ${estimate.timelineRange}.\n\nPlease contact me with architectural options and next steps.`;

    onTransferToQuote({ platform: currentPlatform, subject, message });

    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
    showNotification("Estimate specs applied to the consultation form below!");
  };

  return (
    <section className="section estimator-section" id="estimator">
      <div className="container">
        <div className="section-header">
          <div className="badge">Interactive Cost Calculator</div>
          <h2 className="section-title">
            Configure Your Scope &amp; Estimate Instant Ballpark Pricing
          </h2>
          <p className="section-desc">
            Select your technology platform, deployment scale, and desired hardware/software
            integrations to compute immediate ballpark pricing and delivery schedules.
          </p>
        </div>

        <div className="estimator-box">
          <div className="estimator-controls">
            <div className="estimator-step">
              <div className="step-label">
                <span className="step-number">1</span>
                <span>Select Primary Platform</span>
              </div>
              <div className="platform-grid">
                <button
                  className={`platform-btn${currentPlatform === "web" ? " active" : ""}`}
                  type="button"
                  onClick={() => setCurrentPlatform("web")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                  <span>Custom Web</span>
                </button>

                <button
                  className={`platform-btn${currentPlatform === "mobile" ? " active" : ""}`}
                  type="button"
                  onClick={() => setCurrentPlatform("mobile")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                  <span>iOS &amp; Android</span>
                </button>

                <button
                  className={`platform-btn${currentPlatform === "ecommerce" ? " active" : ""}`}
                  type="button"
                  onClick={() => setCurrentPlatform("ecommerce")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  <span>E-Commerce</span>
                </button>

                <button
                  className={`platform-btn${currentPlatform === "pos" ? " active" : ""}`}
                  type="button"
                  onClick={() => setCurrentPlatform("pos")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                    <path d="M6 15h2v2H6z" />
                    <path d="M10 15h2v2h-2z" />
                    <path d="M14 15h4v2h-4z" />
                  </svg>
                  <span>POS System</span>
                </button>

                <button
                  className={`platform-btn${currentPlatform === "enterprise" ? " active" : ""}`}
                  type="button"
                  onClick={() => setCurrentPlatform("enterprise")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                  <span>Enterprise Suite</span>
                </button>
              </div>
            </div>

            <div className="estimator-step">
              <div className="step-label">
                <span className="step-number">2</span>
                <span>Project Scale &amp; Scope</span>
              </div>
              <div className="tier-selector">
                <button
                  className={`tier-btn${currentTier === "mvp" ? " active" : ""}`}
                  type="button"
                  onClick={() => setCurrentTier("mvp")}
                >
                  <div className="tier-name">Startup MVP</div>
                  <div className="tier-desc">
                    Lean architecture, core features, fast time-to-market
                  </div>
                </button>
                <button
                  className={`tier-btn${currentTier === "growth" ? " active" : ""}`}
                  type="button"
                  onClick={() => setCurrentTier("growth")}
                >
                  <div className="tier-name">Growth Tier</div>
                  <div className="tier-desc">
                    Advanced workflows, multi-role auth, high concurrency
                  </div>
                </button>
                <button
                  className={`tier-btn${currentTier === "enterprise" ? " active" : ""}`}
                  type="button"
                  onClick={() => setCurrentTier("enterprise")}
                >
                  <div className="tier-name">Multi-Store Enterprise</div>
                  <div className="tier-desc">
                    Multi-location POS/branches, SLA support &amp; deep audits
                  </div>
                </button>
              </div>
            </div>

            <div className="estimator-step">
              <div className="step-label">
                <span className="step-number">3</span>
                <span>Desired Technical Capabilities</span>
              </div>
              <div className="features-grid">
                {(
                  [
                    ["auth", "User Roles, Auth & RBAC"],
                    ["payments", "Payment Gateways / POS Terminal"],
                    ["realtime", "Real-Time WebSockets Sync"],
                    ["hardware", "Thermal Printer & Barcode Drivers"],
                    ["cms", "Headless Content Management"],
                    ["analytics", "AI Insights & Sales Telemetry"],
                  ] as [FeatureKey, string][]
                ).map(([key, label]) => {
                  const checked = selectedFeatures.has(key);
                  return (
                    <label
                      key={key}
                      className={`feature-checkbox-label${checked ? " checked" : ""}`}
                    >
                      <input
                        type="checkbox"
                        className="feature-checkbox-input"
                        checked={checked}
                        onChange={() => toggleFeature(key)}
                      />
                      <span>{label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="estimator-summary">
            <div className="summary-header">
              <h3>Estimated Project Investment</h3>
              <p>Non-binding calculation based on standard sprint velocity</p>
            </div>

            <div className="price-display">
              <div className="price-title">Ballpark Estimate (INR)</div>
              <div className="price-range" id="estimatedPrice">
                {estimate.priceRange}
              </div>
              <div className="timeline-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span id="estimatedTimeline">{estimate.timelineRange}</span>
              </div>
            </div>

            <div className="summary-details">
              <div className="detail-row">
                <span className="detail-label">Platform:</span>
                <span className="detail-value" id="summaryPlatform">
                  {estimate.platformName}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Tier:</span>
                <span className="detail-value" id="summaryTier">
                  {estimate.tierName}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Included Modules:</span>
                <span className="detail-value" id="summaryFeaturesCount">
                  {estimate.featuresCount} Selected
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Code Ownership:</span>
                <span className="detail-value" style={{ color: "#10b981" }}>
                  100% Client Handover
                </span>
              </div>
            </div>

            <button
              className="btn btn-primary"
              id="transferToQuoteBtn"
              type="button"
              style={{ width: "100%" }}
              onClick={handleTransfer}
            >
              <span>Lock Estimate &amp; Request Proposal</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
