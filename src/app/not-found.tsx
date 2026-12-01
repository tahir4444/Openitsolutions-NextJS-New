import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        background: "var(--bg-primary)",
      }}
    >
      <div
        style={{
          maxWidth: "520px",
          textAlign: "center",
          background: "#ffffff",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-lg)",
          padding: "48px 32px",
          boxShadow: "var(--shadow-md)",
        }}
      >
        <div className="badge" style={{ marginBottom: "16px" }}>
          404 &bull; Route Not Found
        </div>
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "2rem",
            marginBottom: "12px",
            color: "var(--text-primary)",
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            color: "var(--text-secondary)",
            marginBottom: "28px",
            lineHeight: 1.6,
          }}
        >
          The resource you are looking for may have moved or does not exist.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary btn-sm">
            Return Home &rarr;
          </Link>
          <Link href="/portfolio" className="btn btn-secondary btn-sm">
            View Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
