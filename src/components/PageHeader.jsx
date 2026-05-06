export function PageHeader({ title, subtitle, tag }) {
  return (
    <div
      style={{
        marginBottom: "32px",
        paddingBottom: "24px",
        borderBottom: "0.5px solid var(--color-border)",
      }}
    >
      {tag && (
        <div
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "var(--color-accent)",
            marginBottom: "8px",
            fontWeight: 500,
          }}
        >
          {tag}
        </div>
      )}
      <h1
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(22px, 4vw, 30px)",
          fontWeight: 500,
          color: "var(--color-text-primary)",
          letterSpacing: "-0.02em",
          lineHeight: 1.15,
          marginBottom: subtitle ? "8px" : 0,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "14px",
            color: "var(--color-text-secondary)",
            lineHeight: 1.6,
            maxWidth: "520px",
            margin: 0,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}