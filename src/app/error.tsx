"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
          Application Error
        </div>
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "1.8rem",
            marginBottom: "12px",
            color: "var(--text-primary)",
          }}
        >
          Something went wrong
        </h1>
        <p
          style={{
            color: "var(--text-secondary)",
            marginBottom: "28px",
            lineHeight: 1.6,
          }}
        >
          An unexpected error occurred while rendering this view.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <button type="button" onClick={reset} className="btn btn-primary btn-sm">
            Try Again
          </button>
          <Link href="/" className="btn btn-secondary btn-sm">
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
