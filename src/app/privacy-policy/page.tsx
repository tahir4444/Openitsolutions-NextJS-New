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
            4. Cookie Policy &amp; Consent Management
          </h2>
          <p>
            We categorize cookies into: (a) <strong>Strictly Necessary Cookies</strong>{" "}
            (`oits_csrf_token`, `HttpOnly`, `SameSite=Strict`) required for CSRF security and form
            protection, and (b) <strong>Optional Analytics Cookies</strong> (Google Analytics),
            which remain disabled unless you explicitly click &ldquo;Accept All&rdquo; or enable
            Analytics in Cookie Settings. You can change or withdraw your consent at any time using
            the &ldquo;Cookie Settings&rdquo; link in the footer.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            5. Digital Personal Data Protection (DPDP Act, 2023 — India) Compliance
          </h2>
          <p style={{ marginBottom: 10 }}>
            In accordance with India&apos;s{" "}
            <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>, Open IT
            Solutions acts as a <strong>Data Fiduciary</strong> for personal data collected through
            openitsolutions.in:
          </p>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
            <li>
              <strong>Purpose Limitation &amp; Consent:</strong> Personal data is processed solely
              for the specific purpose of responding to your software inquiry or delivering
              contracted engineering services, based on your explicit consent.
            </li>
            <li>
              <strong>Right to Access &amp; Correction:</strong> As a Data Principal, you may
              request a summary of personal data processed and request correction or updating of
              inaccurate data.
            </li>
            <li>
              <strong>Right to Erasure &amp; Withdrawal of Consent:</strong> You may withdraw
              consent or request permanent deletion of your inquiry records at any time.
            </li>
            <li>
              <strong>Grievance Redressal:</strong> To exercise your DPDP rights or raise a privacy
              grievance, contact our Grievance Officer at{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--accent-blue)" }}>
                {SITE_CONFIG.email}
              </a>{" "}
              or {SITE_CONFIG.phone}. We acknowledge and address grievances within statutory
              timelines.
            </li>
          </ul>
        </section>
      </LegalPageLayout>
    </>
  );
}
