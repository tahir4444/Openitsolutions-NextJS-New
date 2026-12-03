import Link from "next/link";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import type { ServicePageConfig } from "@/lib/service-pages";
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config";
import Footer from "./Footer";
import Header from "./Header";

export default function ServiceLandingLayout({
  config,
}: {
  config: ServicePageConfig;
}) {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: config.title, path: `/${config.slug}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: config.serviceName,
    description: config.description,
    url: `${baseUrl}/${config.slug}`,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: `${baseUrl}/`,
    },
    areaServed: ["IN", "US", "AE", "GB", "Worldwide"],
  };

  const waUrl = getWhatsAppUrl(
    `Hello Open IT Solutions, I'm interested in ${config.title} and would like to discuss a project.`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header variant="home" />
      <main
        style={{
          paddingTop: "130px",
          paddingBottom: "84px",
          background: "var(--bg-primary)",
          minHeight: "82vh",
        }}
      >
        <div className="container" style={{ maxWidth: 1040 }}>
          <nav
            aria-label="Breadcrumb"
            style={{
              fontSize: "0.86rem",
              color: "var(--text-muted)",
              marginBottom: 18,
              display: "flex",
              gap: 8,
              alignItems: "center",
            }}
          >
            <Link href="/" style={{ color: "var(--accent-blue)" }}>
              Home
            </Link>
            <span>/</span>
            <span>{config.title}</span>
          </nav>

          <div className="badge" style={{ marginBottom: 16 }}>
            {config.badge}
          </div>
          <h1
            className="hero-title"
            style={{ maxWidth: 880, marginBottom: 18, fontSize: "clamp(2rem, 4.5vw, 3.1rem)" }}
          >
            {config.headline}
          </h1>
          <p
            style={{
              maxWidth: 760,
              color: "var(--text-secondary)",
              fontSize: "1.1rem",
              lineHeight: 1.7,
              marginBottom: 28,
            }}
          >
            {config.subheadline}
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 48 }}>
            <Link href="/#contact" className="btn btn-primary">
              Request Project Quote &rarr;
            </Link>
            <Link href="/portfolio" className="btn btn-secondary">
              View Case Studies
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-glow"
            >
              WhatsApp Consultation
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
              marginBottom: 44,
            }}
          >
            {config.highlights.map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-md)",
                  padding: "24px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <h2
                  style={{
                    fontSize: "1.12rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: 10,
                  }}
                >
                  {item.title}
                </h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.65 }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              background: "#ffffff",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-md)",
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Core Technology Stack
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {config.techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 999,
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-subtle)",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer variant="home" />
    </>
  );
}
