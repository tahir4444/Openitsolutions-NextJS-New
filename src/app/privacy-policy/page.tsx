import LegalPageLayout from "@/components/LegalPageLayout";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = buildPageMetadata("privacyPolicy");

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LegalPageLayout
        badge="PRIVACY & DATA PROTECTION"
        title="Privacy Policy"
        subtitle="How Open IT Solutions collects, uses, and safeguards inquiry and client data."
        lastUpdated="December 2026"
      >
        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            1. Information We Collect
          </h2>
          <p>
            When you submit a project inquiry or RFP through our website, we collect only the
            details you voluntarily provide: your name, email address, phone or WhatsApp number,
            selected engineering services, estimated budget, and project specifications.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            2. How We Use Your Information
          </h2>
          <p>
            Submitted details are used strictly to evaluate your technical requirements, prepare
            architectural proposals, and communicate with you regarding your project. We never sell,
            rent, or share your contact details or project specifications with third-party marketers.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            3. Strict NDA &amp; Confidentiality
          </h2>
          <p>
            All technical scopes, business workflows, and proprietary ideas shared during
            consultations are treated as strictly confidential. Mutual Non-Disclosure Agreements
            (NDAs) are executed prior to discovery or repository access upon request.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            4. Security &amp; Cookies
          </h2>
          <p>
            Form submissions are protected by HMAC-SHA256 CSRF tokens (`oits_csrf_token`, `HttpOnly`,
            `SameSite=Lax`) and encrypted HTTPS transport. You may request deletion of your inquiry
            records at any time by emailing{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--accent-blue)" }}>
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </section>
      </LegalPageLayout>
    </>
  );
}
