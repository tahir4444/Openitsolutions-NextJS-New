import Link from "next/link";
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";

export default function Footer() {
  const year = new Date().getFullYear();
  const waUrl = getWhatsAppUrl(
    "Hello Open IT Solutions, I would like to discuss a software project"
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="logo-symbol" style={{ width: 38, height: 38 }}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ width: 20, height: 20 }}
                >
                  <path d="M7 8L3 12L7 16" stroke="#00f2fe" />
                  <path d="M17 8L21 12L17 16" stroke="#00f2fe" />
                </svg>
              </div>
              <span style={{ fontSize: "1.2rem", fontWeight: 700 }}>{SITE_CONFIG.name}</span>
            </div>

            <p>
              Full-cycle software engineering company specializing in enterprise web applications,
              native iOS &amp; Android mobile platforms, high-velocity e-commerce, headless CMS,
              and smart cloud POS systems.
            </p>

            <div className="footer-socials">
              <a href="#contact" className="social-link" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
              <a href="#contact" className="social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#contact" className="social-link" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Engineering Services</h4>
            <div className="footer-links">
              <Link href="/#services">Custom Web Development</Link>
              <Link href="/#services">iOS &amp; Android Apps</Link>
              <Link href="/#services">E-Commerce Platforms</Link>
              <Link href="/#services">Headless CMS Solutions</Link>
              <Link href="/#pos-ecosystem">Smart Point of Sale (POS)</Link>
              <Link href="/#services">Cloud &amp; DevOps</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>POS &amp; Architecture</h4>
            <div className="footer-links">
              <Link href="/#pos-ecosystem">Retail Checkout POS</Link>
              <Link href="/#pos-ecosystem">Restaurant Table &amp; KDS</Link>
              <Link href="/#pos-ecosystem">ESC/POS Thermal Printing</Link>
              <Link href="/#pos-ecosystem">Multi-Store Inventory</Link>
              <Link href="/#estimator">Cost &amp; Scope Calculator</Link>
              <Link href="/#tech-stack">Technology Matrix</Link>
              <Link href="/profile" style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>
                Corporate Profile &rarr;
              </Link>
              <Link href="/portfolio" style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>
                Portfolio Hub &amp; Deliveries &rarr;
              </Link>
              <a
                href={SITE_CONFIG.pdfProfilePath}
                download="OpenITSolutions_Company_Profile.pdf"
                style={{
                  color: "#2563eb",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span>📥 Profile PDF (4-Page Deck)</span>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Get in Touch</h4>
            <div className="footer-links">
              <span style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
                Domain: openitsolutions.in
              </span>
              <span style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
                Email:{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--text-primary)" }}>
                  {SITE_CONFIG.email}
                </a>
              </span>
              <span style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
                Mobile/WhatsApp:{" "}
                <a
                  href={SITE_CONFIG.phoneHref}
                  style={{ color: "var(--accent-cyan)", fontWeight: 600 }}
                >
                  {SITE_CONFIG.phone}
                </a>
              </span>
              <span style={{ color: "#94a3b8", fontSize: "0.88rem" }}>
                Engineering Headquarters: {SITE_CONFIG.location}
              </span>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--accent-emerald)",
                  fontWeight: 600,
                  marginTop: 6,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>💬 WhatsApp: {SITE_CONFIG.phone}</span> &rarr;
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; <span id="copyrightYear">{year}</span> Open IT Solutions (openitsolutions.in). All
            rights reserved.
          </div>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/profile">Company Profile</Link>
            <a href={SITE_CONFIG.pdfProfilePath} target="_blank" rel="noopener noreferrer">
              Profile PDF
            </a>
            <Link href="/#contact">Privacy Policy</Link>
            <Link href="/#contact">Terms of Engagement</Link>
            <Link href="/#contact">IP Guarantee</Link>
            <Link href="/#contact">Security Standards</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
