"use client";

import { useState } from "react";
import type { ServiceKey } from "./ServiceModal";
import { useToast } from "./ToastProvider";

type PosViewKey = "retail" | "restaurant" | "inventory" | "analytics";

const POS_CONTENT: Record<
  PosViewKey,
  { title: string; desc: string; spec1: string; spec2: string }
> = {
  retail: {
    title: "Ultra-Fast Retail Checkout & Barcode Processing",
    desc: "Engineered for high-volume convenience, apparel, and electronics retailers. Sub-second scanning, instant multi-tender checkout, offline receipt spooling, and real-time inventory decrement across all branch terminals.",
    spec1: "Sub-30ms barcode lookup via indexed SQLite cache",
    spec2: "ESC/POS native printing for Star, Epson & Bixolon",
  },
  restaurant: {
    title: "Restaurant Table Management & Kitchen Display (KDS)",
    desc: "Seamless dining operations: interactive visual floor plans, split bill by seat or item, instant kitchen order ticket (KOT) firing to prep stations, and handheld waiter terminal synchronization.",
    spec1: "Real-time WebSocket sync between Waiter & KDS screens",
    spec2: "Custom modifiers, combo meal routing & table timers",
  },
  inventory: {
    title: "Multi-Location Cloud Inventory & Stock Auditing",
    desc: "Centralized control for multi-outlet retail chains. Automated purchase orders, cross-branch stock transfer slips, batch/expiry tracking, and low-stock SMS/Email dispatch.",
    spec1: "Multi-warehouse reorder thresholds & serial tracking",
    spec2: "Stock take mode with handheld Bluetooth scanners",
  },
  analytics: {
    title: "Live Executive Telemetry & Remote POS Dashboard",
    desc: "Real-time visibility from any browser or phone: live sales velocity, shift cash drawers, staff commission tracking, top grossing SKUs, and end-of-day Z-Report reconciliation.",
    spec1: "Automated Z-Report generation with cash drawer delta",
    spec2: "Cloud backup with bank-grade 256-bit AES encryption",
  },
};

interface PosSimulatorProps {
  onExploreService: (key: ServiceKey) => void;
}

export default function PosSimulator({ onExploreService }: PosSimulatorProps) {
  const [activeView, setActiveView] = useState<PosViewKey>("retail");
  const { showNotification } = useToast();
  const content = POS_CONTENT[activeView];

  return (
    <section className="section pos-section" id="pos-ecosystem">
      <div className="container">
        <div className="section-header">
          <div className="badge pos-hero-badge">Hardware &amp; Cloud Harmony</div>
          <h2 className="section-title">
            Smart Cloud &amp; Hybrid POS Systems Engineered for Real-World Retail &amp; Dining
          </h2>
          <p className="section-desc">
            Say goodbye to sluggish, fragile registers. Open IT Solutions builds bulletproof POS
            software that keeps ringing sales even during internet outages, synchronizes
            multi-branch inventory, and interfaces directly with retail hardware.
          </p>
        </div>

        <div className="pos-ecosystem-box">
          <div className="pos-tab-nav">
            {(
              [
                ["retail", "🛒 Retail Quick-Checkout"],
                ["restaurant", "🍽️ Restaurant Table & KDS"],
                ["inventory", "📦 Multi-Store Inventory"],
                ["analytics", "📊 Live Telemetry & Z-Reports"],
              ] as [PosViewKey, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`pos-tab-btn${activeView === key ? " active" : ""}`}
                onClick={() => setActiveView(key)}
              >
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="pos-display-grid">
            <div className="pos-features-list">
              <h4 id="posFeatureTitle">{content.title}</h4>
              <p id="posFeatureDesc">{content.desc}</p>

              <div className="pos-specs-grid">
                <div className="spec-item">
                  <div className="spec-title">Latency &amp; Engine</div>
                  <div className="spec-detail" id="posSpec1">
                    {content.spec1}
                  </div>
                </div>
                <div className="spec-item">
                  <div className="spec-title">Hardware Protocol</div>
                  <div className="spec-detail" id="posSpec2">
                    {content.spec2}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <a href="#contact" className="btn btn-primary btn-sm">
                  Schedule POS Demo
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm explore-service-btn"
                  onClick={() => onExploreService("pos")}
                >
                  Hardware Compatibility List
                </button>
              </div>
            </div>

            <div className="pos-screen-mockup">
              <div className="pos-screen-header">
                <span style={{ fontFamily: "var(--font-code)", fontWeight: 600 }}>
                  TERMINAL #04 &bull; COUNTER 1
                </span>
                <div className="pos-status-pills">
                  <span className="status-pill">PRINTER: ONLINE</span>
                  <span
                    className="status-pill"
                    style={{ background: "#f0f9ff", color: "var(--accent-cyan)" }}
                  >
                    OFFLINE-READY
                  </span>
                </div>
              </div>

              <div className="pos-screen-body">
                <div className={`pos-view-content${activeView === "retail" ? " active" : ""}`}>
                  <table className="cart-table">
                    <thead>
                      <tr>
                        <th>Item Description</th>
                        <th>SKU</th>
                        <th>Qty</th>
                        <th style={{ textAlign: "right" }}>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Mechanical Gaming Keyboard</td>
                        <td style={{ fontFamily: "var(--font-code)", color: "var(--text-muted)" }}>
                          SKU-88210
                        </td>
                        <td>1</td>
                        <td style={{ textAlign: "right", color: "var(--accent-cyan)" }}>$89.00</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>USB-C Braided Cable 2M</td>
                        <td style={{ fontFamily: "var(--font-code)", color: "var(--text-muted)" }}>
                          SKU-10492
                        </td>
                        <td>2</td>
                        <td style={{ textAlign: "right", color: "var(--accent-cyan)" }}>$24.00</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Ergonomic Mouse Mat XL</td>
                        <td style={{ fontFamily: "var(--font-code)", color: "var(--text-muted)" }}>
                          SKU-49102
                        </td>
                        <td>1</td>
                        <td style={{ textAlign: "right", color: "var(--accent-cyan)" }}>$19.50</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="cart-total-row">
                    <span>Total (Incl. Tax 8%):</span>
                    <span style={{ color: "var(--accent-cyan)", fontSize: "1.3rem", fontWeight: 700 }}>
                      $143.10
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() =>
                        showNotification(
                          "Demo: Cash Drawer Opened & 80mm ESC/POS Thermal Receipt Sent to Printer!"
                        )
                      }
                    >
                      💳 Pay &amp; Print Receipt
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        showNotification(
                          "Demo: Split bill modal opened with cash/card/UPI support."
                        )
                      }
                    >
                      Split Bill
                    </button>
                  </div>
                </div>

                <div className={`pos-view-content${activeView === "restaurant" ? " active" : ""}`}>
                  <div className="kds-tables-grid">
                    <div
                      style={{
                        background: "#f8fafc",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: 8,
                        padding: 12,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "0.8rem",
                          marginBottom: 6,
                        }}
                      >
                        <strong style={{ color: "#f59e0b" }}>TABLE 04 (4 Guests)</strong>
                        <span style={{ color: "#10b981" }}>Order Sent (8m ago)</span>
                      </div>
                      <ul style={{ fontSize: "0.82rem", lineHeight: 1.6, color: "var(--text-secondary)" }}>
                        <li>1x Truffle Mushroom Pasta (No Onion)</li>
                        <li>2x Wood-Fired Margherita Pizza</li>
                        <li>2x Fresh Lime Soda</li>
                      </ul>
                    </div>
                    <div
                      style={{
                        background: "#f8fafc",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: 8,
                        padding: 12,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "0.8rem",
                          marginBottom: 6,
                        }}
                      >
                        <strong style={{ color: "var(--accent-cyan)" }}>TABLE 09 (2 Guests)</strong>
                        <span style={{ color: "#a855f7" }}>Bill Requested</span>
                      </div>
                      <ul style={{ fontSize: "0.82rem", lineHeight: 1.6, color: "var(--text-secondary)" }}>
                        <li>1x Grilled Sea Bass</li>
                        <li>1x Caesar Salad (Extra Dressing)</li>
                        <li>1x Sparkling Water 750ml</li>
                      </ul>
                    </div>
                  </div>
                  <div
                    style={{
                      background: "rgba(16, 185, 129, 0.08)",
                      padding: 10,
                      borderRadius: 6,
                      fontSize: "0.82rem",
                      color: "#10b981",
                      textAlign: "center",
                    }}
                  >
                    ✔ Waiter Handheld Tablet Synced with Kitchen Prep Display
                  </div>
                </div>

                <div className={`pos-view-content${activeView === "inventory" ? " active" : ""}`}>
                  <div style={{ fontSize: "0.82rem", marginBottom: 12, color: "#94a3b8" }}>
                    Live Inventory Status across Central Warehouse &amp; Outlets:
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: "0.82rem" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: 8,
                        background: "#f8fafc",
                        borderRadius: 6,
                      }}
                    >
                      <span>Downtown Flagship Outlet</span>
                      <span style={{ color: "#10b981", fontWeight: 600 }}>1,420 Items in Stock</span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: 8,
                        background: "#f8fafc",
                        borderRadius: 6,
                      }}
                    >
                      <span>Suburban Mall Outlet</span>
                      <span style={{ color: "#f59e0b", fontWeight: 600 }}>
                        88 Items (Low Stock Alert)
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: 8,
                        background: "#f8fafc",
                        borderRadius: 6,
                      }}
                    >
                      <span>Main Logistics Depot</span>
                      <span style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>
                        18,400 Units Available
                      </span>
                    </div>
                  </div>
                  <div style={{ marginTop: 14, textAlign: "center" }}>
                    <span style={{ fontSize: "0.8rem", color: "var(--accent-purple)" }}>
                      Automated Low-Stock PO Generation &amp; Barcode SKU Audit Active
                    </span>
                  </div>
                </div>

                <div className={`pos-view-content${activeView === "analytics" ? " active" : ""}`}>
                  <div className="pos-telemetry-grid">
                    <div
                      style={{
                        background: "#f8fafc",
                        padding: 10,
                        borderRadius: 6,
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "0.72rem", color: "#94a3b8" }}>TODAY&apos;S GROSS</div>
                      <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-cyan)" }}>
                        $12,840.50
                      </div>
                    </div>
                    <div
                      style={{
                        background: "#f8fafc",
                        padding: 10,
                        borderRadius: 6,
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "0.72rem", color: "#94a3b8" }}>ORDERS COUNT</div>
                      <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-primary)" }}>
                        342
                      </div>
                    </div>
                    <div
                      style={{
                        background: "#f8fafc",
                        padding: 10,
                        borderRadius: 6,
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "0.72rem", color: "#94a3b8" }}>AVG TICKET</div>
                      <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "#10b981" }}>
                        $37.54
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#94a3b8", textAlign: "center" }}>
                    Instant End-of-Day Z-Report exportable to Excel, QuickBooks &amp; Xero.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pos-hardware-strip">
            <div className="hardware-title">
              Direct Hardware Compatibility &amp; Certified Peripheral Drivers
            </div>
            <div className="hardware-badges">
              <div className="hw-badge">🖨️ ESC/POS Thermal Printers (80mm &amp; 58mm)</div>
              <div className="hw-badge">📱 Handheld Android POS (Sunmi, PAX, Clover)</div>
              <div className="hw-badge">📷 1D/2D QR &amp; Barcode Laser Scanners</div>
              <div className="hw-badge">💵 RJ11 / RJ12 Electric Cash Drawers</div>
              <div className="hw-badge">⚖️ Serial RS232 Weight Scales</div>
              <div className="hw-badge">💳 EMV Chip &amp; NFC Contactless Terminals</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
