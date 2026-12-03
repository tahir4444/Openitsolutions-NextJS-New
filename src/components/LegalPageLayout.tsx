import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import Footer from "./Footer";
import Header from "./Header";

interface LegalPageLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  children: ReactNode;
}

export default function LegalPageLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <Header variant="home" />
      <main
        style={{
          paddingTop: "130px",
          paddingBottom: "80px",
          background: "var(--bg-primary)",
          minHeight: "80vh",
        }}
      >
        <div className="container" style={{ maxWidth: 860 }}>
          <div style={{ marginBottom: 32 }}>
            <div className="badge" style={{ marginBottom: 14 }}>
              {badge}
            </div>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 800,
                color: "var(--text-primary)",
                marginBottom: 12,
                lineHeight: 1.15,
              }}
            >
              {title}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.6 }}>
              {subtitle}
            </p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 10 }}>
              Last updated: {lastUpdated} &bull; {SITE_CONFIG.name} (openitsolutions.in)
            </p>
          </div>

          <div
            style={{
              background: "#ffffff",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-lg)",
              padding: "36px 32px",
              boxShadow: "var(--shadow-sm)",
              display: "flex",
              flexDirection: "column",
              gap: 28,
              color: "var(--text-secondary)",
              lineHeight: 1.75,
              fontSize: "0.98rem",
            }}
          >
            {children}

            <div
              style={{
                borderTop: "1px solid var(--border-subtle)",
                paddingTop: 24,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <Link href="/" className="btn btn-secondary btn-sm">
                &larr; Back to Home
              </Link>
              <Link href="/#contact" className="btn btn-primary btn-sm">
                Contact Our Team &rarr;
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer variant="home" />
    </>
  );
}
