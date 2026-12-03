import LegalPageLayout from "@/components/LegalPageLayout";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = buildPageMetadata("terms");

export default function TermsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms of Engagement", path: "/terms" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LegalPageLayout
        badge="TERMS & IP GUARANTEE"
        title="Terms of Engagement"
        subtitle="Intellectual property ownership, delivery milestones, warranty, and security standards."
        lastUpdated="December 2026"
      >
        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            1. 100% Source Code &amp; IP Ownership
          </h2>
          <p>
            Upon milestone completion and settlement, clients receive 100% ownership of all custom
            source code, Git repositories, design assets, and cloud infrastructure configurations
            with zero vendor lock-in or recurring licensing fees.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            2. Agile Sprint Delivery &amp; Milestones
          </h2>
          <p>
            Projects are executed in transparent sprints with bi-weekly staging deployments,
            architectural reviews, and clearly defined acceptance criteria agreed upon before
            engineering begins.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            3. Post-Launch Warranty &amp; SLA Support
          </h2>
          <p>
            Every delivered system includes a complimentary 60-day bug-fix warranty covering
            production defects against agreed specifications. Optional 24/7 SLA maintenance plans
            are available for ongoing monitoring, OS patches, and feature iterations.
          </p>
        </section>

        <section>
          <h2 style={{ color: "var(--text-primary)", fontSize: "1.2rem", marginBottom: 8 }}>
            4. Contact
          </h2>
          <p>
            For custom MSA/SLA agreements or enterprise procurement inquiries, contact{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--accent-blue)" }}>
              {SITE_CONFIG.email}
            </a>{" "}
            or call {SITE_CONFIG.phone}.
          </p>
        </section>
      </LegalPageLayout>
    </>
  );
}
