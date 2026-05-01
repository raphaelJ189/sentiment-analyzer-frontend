/**
 * StatusMessage — inline alert for error or info states
 * @param {{ type: "error" | "info", message: string }} props
 */
export function StatusMessage({ type, message }) {
  if (!message) return null;

  const styles = {
    error: {
      color: "var(--color-negative)",
      bg: "var(--color-negative-bg)",
      border: "rgba(248,113,113,0.2)",
      icon: "✕",
    },
    info: {
      color: "var(--color-amber)",
      bg: "var(--color-amber-glow)",
      border: "rgba(245,158,11,0.2)",
      icon: "◆",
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
        padding: "12px 16px",
        background: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: "var(--radius-md)",
        color: s.color,
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        lineHeight: "1.6",
      }}
    >
      <span style={{ flexShrink: 0, fontWeight: 700, marginTop: "1px" }}>
        {s.icon}
      </span>
      <span>{message}</span>
    </div>
  );
}
