export function Spinner({ size = 18, label = "Processing..." }) {
  return (
    <span
      role="status"
      aria-label={label}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        color: "var(--color-text-secondary)",
        fontSize: "13px",
        fontFamily: "var(--font-sans)",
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
        <circle cx="12" cy="12" r="10" stroke="var(--color-border)" strokeWidth="2" />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {label}
    </span>
  );
}