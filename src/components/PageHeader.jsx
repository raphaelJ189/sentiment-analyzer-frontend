/**
 * PageHeader — consistent page title block
 * @param {{ title: string, subtitle: string, tag: string }} props
 */
export function PageHeader({ title, subtitle, tag }) {
  return (
    <div
      style={{
        marginBottom: "32px",
        paddingBottom: "24px",
        borderBottom: "1px solid var(--color-border-subtle)",
      }}
    >
      {tag && (
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.15em",
            color: "var(--color-amber)",
            marginBottom: "8px",
            fontWeight: 700,
          }}
        >
          {tag}
        </div>
      )}
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(24px, 4vw, 36px)",
          fontWeight: 800,
          color: "var(--color-text-primary)",
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          marginBottom: subtitle ? "8px" : 0,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            color: "var(--color-text-secondary)",
            lineHeight: 1.7,
            maxWidth: "560px",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
