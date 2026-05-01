import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "50vh",
        textAlign: "center",
        gap: "16px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "80px",
          fontWeight: 800,
          color: "var(--color-border)",
          lineHeight: 1,
        }}
      >
        404
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          color: "var(--color-text-muted)",
        }}
      >
        Page not found
      </div>
      <Link
        to="/"
        style={{
          marginTop: "8px",
          padding: "8px 20px",
          background: "var(--color-amber)",
          borderRadius: "var(--radius-md)",
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: "#0b0b0e",
          textDecoration: "none",
          transition: "opacity 0.15s ease",
        }}
        onMouseEnter={(e) => (e.target.style.opacity = "0.85")}
        onMouseLeave={(e) => (e.target.style.opacity = "1")}
      >
        ← BACK HOME
      </Link>
    </div>
  );
}
