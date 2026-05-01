/**
 * Spinner — minimal amber loading indicator
 * @param {{ size?: number, label?: string }} props
 */
export function Spinner({ size = 20, label = "Processing..." }) {
  return (
    <span
      role="status"
      aria-label={label}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        color: "var(--color-text-secondary)",
        fontSize: "12px",
        fontFamily: "var(--font-mono)",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        style={{ animation: "spin 0.8s linear infinite", flexShrink: 0 }}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="var(--color-border)"
          strokeWidth="2"
        />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke="var(--color-amber)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {label}
    </span>
  );
}
