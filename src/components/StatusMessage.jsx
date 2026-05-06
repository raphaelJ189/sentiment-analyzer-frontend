export function StatusMessage({ type, message }) {
  if (!message) return null;

  const styles = {
    error: {
      color: "var(--color-negative)",
      bg: "var(--color-negative-bg)",
      border: "#F7C1C1",
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: "1px" }}>
          <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M7 4v3.5M7 9.5v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      ),
    },
    info: {
      color: "var(--color-accent-dim)",
      bg: "var(--color-accent-glow)",
      border: "#9FE1CB",
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: "1px" }}>
          <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M7 6v4M7 4v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      ),
    },
  };

  const s = styles[type] || styles.info;

  return (
    <div
      role="alert"
      className="animate-fade-in"
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "10px",
        padding: "12px 14px",
        background: s.bg,
        border: `0.5px solid ${s.border}`,
        borderRadius: "var(--radius-md)",
        color: s.color,
        fontFamily: "var(--font-sans)",
        fontSize: "13px",
        lineHeight: 1.6,
      }}
    >
      {s.icon}
      <span>{message}</span>
    </div>
  );
}