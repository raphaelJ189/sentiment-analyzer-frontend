import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "SINGLE", icon: "◉" },
  { to: "/batch", label: "BATCH", icon: "▤" },
  { to: "/upload", label: "UPLOAD", icon: "⬆" },
];

export function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(11,11,14,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--color-border-subtle)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {/* Amber mark */}
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              border: "2px solid var(--color-amber)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "var(--color-amber)",
              }}
            />
          </div>

          <div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "15px",
                color: "var(--color-text-primary)",
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              SentimentIQ
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                color: "var(--color-text-muted)",
                letterSpacing: "0.1em",
                marginTop: "2px",
              }}
            >
              NLP ENGINE v1.0
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav
          aria-label="Main navigation"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              style={({ isActive }) => ({
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                borderRadius: "var(--radius-md)",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textDecoration: "none",
                transition: "all 0.15s ease",
                color: isActive
                  ? "var(--color-amber)"
                  : "var(--color-text-secondary)",
                background: isActive
                  ? "var(--color-amber-glow)"
                  : "transparent",
                border: isActive
                  ? "1px solid rgba(245,158,11,0.2)"
                  : "1px solid transparent",
              })}
            >
              <span style={{ fontSize: "9px" }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
