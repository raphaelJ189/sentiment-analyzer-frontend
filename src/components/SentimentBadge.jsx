/**
 * SentimentBadge
 * Displays a sentiment label with consistent color coding.
 *
 * @param {{ sentiment: string, size?: "sm" | "md" | "lg" }} props
 */
export function SentimentBadge({ sentiment, size = "md" }) {
  const normalized = (sentiment || "").toLowerCase();

  const config = {
    positive: {
      label: "POSITIVE",
      color: "var(--color-positive)",
      bg: "var(--color-positive-bg)",
      icon: "▲",
    },
    negative: {
      label: "NEGATIVE",
      color: "var(--color-negative)",
      bg: "var(--color-negative-bg)",
      icon: "▼",
    },
    neutral: {
      label: "NEUTRAL",
      color: "var(--color-neutral)",
      bg: "var(--color-neutral-bg)",
      icon: "●",
    },
    "very positive": {
      label: "VERY POSITIVE",
      color: "var(--color-positive)",
      bg: "var(--color-positive-bg)",
      icon: "▲▲",
    },
    "very negative": {
      label: "VERY NEGATIVE",
      color: "var(--color-negative)",
      bg: "var(--color-negative-bg)",
      icon: "▼▼",
    },
  };

  const current = config[normalized] || {
    label: (sentiment || "UNKNOWN").toUpperCase(),
    color: "var(--color-text-muted)",
    bg: "rgba(85,85,95,0.1)",
    icon: "?",
  };

  const sizeStyles = {
    sm: { fontSize: "10px", padding: "2px 8px", gap: "4px" },
    md: { fontSize: "11px", padding: "4px 10px", gap: "6px" },
    lg: { fontSize: "13px", padding: "6px 14px", gap: "8px" },
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: sizeStyles[size].gap,
        padding: sizeStyles[size].padding,
        fontSize: sizeStyles[size].fontSize,
        fontFamily: "var(--font-mono)",
        fontWeight: 700,
        letterSpacing: "0.08em",
        color: current.color,
        background: current.bg,
        border: `1px solid ${current.color}30`,
        borderRadius: "var(--radius-sm)",
        whiteSpace: "nowrap",
        userSelect: "none",
      }}
    >
      <span style={{ fontSize: size === "lg" ? "10px" : "8px" }}>
        {current.icon}
      </span>
      {current.label}
    </span>
  );
}
