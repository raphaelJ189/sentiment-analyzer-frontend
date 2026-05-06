import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/",       label: "Single" },
  { to: "/batch",  label: "Batch"  },
  { to: "/upload", label: "Upload" },
];

export function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "var(--color-bg-base)",
        borderBottom: "0.5px solid var(--color-border)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px",
          height: "56px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "var(--radius-md)",
              background: "var(--color-accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="2.5" fill="white" />
              <path d="M7 1v2M7 11v2M1 7h2M11 7h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
                fontSize: "15px",
                color: "var(--color-text-primary)",
                letterSpacing: "-0.01em",
                lineHeight: 1,
              }}
            >
              SentimentIQ
            </div>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                color: "var(--color-text-muted)",
                marginTop: "2px",
              }}
            >
              NLP analysis
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav aria-label="Main navigation" style={{ display: "flex", alignItems: "center", gap: "2px" }}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              style={({ isActive }) => ({
                display: "inline-flex",
                alignItems: "center",
                padding: "6px 14px",
                borderRadius: "var(--radius-md)",
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
                fontWeight: isActive ? 500 : 400,
                textDecoration: "none",
                transition: "all 0.15s ease",
                color: isActive ? "var(--color-accent-dim)" : "var(--color-text-secondary)",
                background: isActive ? "var(--color-accent-glow)" : "transparent",
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}