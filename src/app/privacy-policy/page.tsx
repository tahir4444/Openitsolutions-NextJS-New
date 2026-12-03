import CookieSettingsButton from "@/components/CookieSettingsButton";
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
        badge="PRIVACY • DPDP ACT (INDIA) • EU/UK GDPR"
        title="Privacy, DPDP & GDPR Policy"
        subtitle="How Open IT Solutions collects, processes, retains, and safeguards personal data under India's DPDP Act, 2023 and the EU/UK GDPR."
        lastUpdated="December 2026"
      >
        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            1. Data Controller / Data Fiduciary Identity
          </h2>
          <p>
            <strong>Open IT Solutions</strong> (<code>openitsolutions.in</code>) is the Data
            Fiduciary (under India&apos;s DPDP Act, 2023) and Data Controller (under the EU/UK GDPR)
            responsible for personal data submitted through this website. Contact:{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--accent-blue)" }}>
              {SITE_CONFIG.email}
            </a>{" "}
            &bull; {SITE_CONFIG.phone}.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            2. Personal Data Collected &amp; Lawful Bases (GDPR Art. 6 &amp; DPDP Sec. 4–6)
          </h2>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
            <li>
              <strong>Inquiry &amp; RFP Data (Consent &amp; Pre-Contractual Steps):</strong> Name,
              business email, phone/WhatsApp number, budget range, selected services, and project
              description — collected only with your explicit, affirmative consent to evaluate your
              request and prepare a proposal.
            </li>
            <li>
              <strong>Security &amp; Anti-Abuse Telemetry (Legitimate Interest):</strong> IP
              addresses are processed transiently for HMAC CSRF validation and rate limiting in
              Cloudflare KV to prevent automated spam and abuse.
            </li>
            <li>
              <strong>Optional Analytics (Explicit Consent Only):</strong> Google Analytics is
              disabled by default and loads only if you accept Analytics cookies. Global Privacy
              Control (GPC) browser signals are respected automatically.
            </li>
          </ul>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            3. Data Retention &amp; International Transfers
          </h2>
          <p style={{ marginBottom: 8 }}>
            Inquiry emails are retained only as long as necessary to evaluate or fulfill your
            project (and for up to <strong>24 months</strong> for inactive leads, unless you request
            earlier erasure). Security rate-limit records in Cloudflare KV automatically expire after{" "}
            <strong>24 hours</strong>, and CSRF security cookies (<code>oits_csrf_token</code>)
            expire after <strong>1 hour</strong>.
          </p>
          <p>
            Our edge infrastructure and email delivery rely on vetted sub-processors:{" "}
            <strong>Cloudflare</strong> (global edge hosting, Pages Functions, and KV storage) and{" "}
            <strong>Resend / Brevo</strong> (transactional email dispatch over TLS). Where data is
            transferred outside India or the EEA, transfers are protected by TLS encryption and
            Standard Contractual Clauses (SCCs) or equivalent statutory safeguards.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            4. Cookie Policy &amp; Consent Withdrawal
          </h2>
          <p style={{ marginBottom: 12 }}>
            We use strictly necessary cookies (<code>oits_csrf_token</code>, <code>HttpOnly</code>,{" "}
            <code>SameSite=Strict</code>) for form security, and optional analytics cookies only
            with your explicit opt-in consent.
          </p>
          <CookieSettingsButton
            label="Manage or Withdraw Cookie Consent"
            className="btn btn-secondary btn-sm"
          />
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            5. Your Rights (India DPDP Act, 2023 &amp; EU/UK GDPR)
          </h2>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
            <li>
              <strong>Access &amp; Portability (DPDP Sec. 11 / GDPR Art. 15, 20):</strong> Request a
              copy of the personal data we hold about you in a structured format.
            </li>
            <li>
              <strong>Correction &amp; Erasure (DPDP Sec. 12 / GDPR Art. 16, 17):</strong> Request
              correction of inaccurate data or permanent deletion (&ldquo;Right to be
              Forgotten&rdquo;).
            </li>
            <li>
              <strong>Withdraw Consent &amp; Object (DPDP Sec. 6(4) / GDPR Art. 7(3), 21):</strong>{" "}
              Withdraw consent at any time without affecting prior lawful processing.
            </li>
            <li>
              <strong>Nomination (DPDP Sec. 14):</strong> Nominate another individual to exercise
              your rights in the event of death or incapacity.
            </li>
            <li>
              <strong>Grievance Redressal &amp; Supervisory Authority:</strong> Contact our Grievance
              Officer / Privacy Lead at{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--accent-blue)" }}>
                {SITE_CONFIG.email}
              </a>{" "}
              or {SITE_CONFIG.phone}. You also retain the right to lodge a complaint with the{" "}
              <strong>Data Protection Board of India</strong> or your local{" "}
              <strong>EU/EEA Data Protection Authority</strong>.
            </li>
          </ul>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            6. Children&apos;s Privacy &amp; NDA Confidentiality
          </h2>
          <p>
            Our B2B software engineering services are intended strictly for business and adult users
            (18+ years). We do not knowingly collect personal data from minors. All shared project
            specifications are treated as strictly confidential, with mutual NDAs executed upon
            request.
          </p>
        </section>
      </LegalPageLayout>
    </>
  );
}
