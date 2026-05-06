export function SentimentBadge({ sentiment, size = "md" }) {
  const normalized = (sentiment || "").toLowerCase();

  const config = {
    positive: {
      label: "Positive",
      color: "var(--color-positive)",
      bg: "var(--color-positive-bg)",
      border: "#9FE1CB",
    },
    negative: {
      label: "Negative",
      color: "var(--color-negative)",
      bg: "var(--color-negative-bg)",
      border: "#F7C1C1",
    },
    neutral: {
      label: "Neutral",
      color: "var(--color-neutral)",
      bg: "var(--color-neutral-bg)",
      border: "#D3D1C7",
    },
    "very positive": {
      label: "Very positive",
      color: "var(--color-positive)",
      bg: "var(--color-positive-bg)",
      border: "#9FE1CB",
    },
    "very negative": {
      label: "Very negative",
      color: "var(--color-negative)",
      bg: "var(--color-negative-bg)",
      border: "#F7C1C1",
    },
  };

  const current = config[normalized] || {
    label: sentiment || "Unknown",
    color: "var(--color-text-muted)",
    bg: "var(--color-bg-elevated)",
    border: "var(--color-border)",
  };

  const sizeStyles = {
    sm: { fontSize: "11px", padding: "2px 8px",  dotSize: "6px"  },
    md: { fontSize: "12px", padding: "4px 10px", dotSize: "7px"  },
    lg: { fontSize: "13px", padding: "5px 12px", dotSize: "8px"  },
  };

  const s = sizeStyles[size];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: s.padding,
        fontSize: s.fontSize,
        fontFamily: "var(--font-sans)",
        fontWeight: 500,
        color: current.color,
        background: current.bg,
        border: `0.5px solid ${current.border}`,
        borderRadius: "20px",
        whiteSpace: "nowrap",
        userSelect: "none",
      }}
    >
      <span
        style={{
          width: s.dotSize,
          height: s.dotSize,
          borderRadius: "50%",
          background: current.color,
          flexShrink: 0,
        }}
      />
      {current.label}
    </span>
  );
}