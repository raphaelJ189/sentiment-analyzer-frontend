import { SentimentBadge } from "./SentimentBadge";

export function BatchResultsTable({ results }) {
  if (!results || results.length === 0) {
    return (
      <div
        style={{
          padding: "48px 24px",
          textAlign: "center",
          color: "var(--color-text-muted)",
          fontFamily: "var(--font-sans)",
          fontSize: "13px",
          border: "0.5px dashed var(--color-border)",
          borderRadius: "var(--radius-lg)",
          background: "var(--color-bg-surface)",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"
          style={{ margin: "0 auto 12px", display: "block", opacity: 0.3 }}>
          <rect x="4" y="8" width="24" height="3" rx="1.5" fill="currentColor" />
          <rect x="4" y="14.5" width="24" height="3" rx="1.5" fill="currentColor" />
          <rect x="4" y="21" width="16" height="3" rx="1.5" fill="currentColor" />
        </svg>
        No results to display
      </div>
    );
  }

  const counts = results.reduce(
    (acc, r) => {
      const key = (r.sentiment || "").toLowerCase();
      if (key.includes("positive")) acc.positive++;
      else if (key.includes("negative")) acc.negative++;
      else acc.neutral++;
      if (r.status === "Failed") acc.failed++;
      return acc;
    },
    { positive: 0, negative: 0, neutral: 0, failed: 0 }
  );

  const total = results.length;

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
        {[
          { label: "Total",    value: total,           color: "var(--color-text-primary)"   },
          { label: "Positive", value: counts.positive, color: "var(--color-positive)"       },
          { label: "Negative", value: counts.negative, color: "var(--color-negative)"       },
          { label: "Neutral",  value: counts.neutral,  color: "var(--color-neutral)"        },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              padding: "14px 12px",
              background: "var(--color-bg-surface)",
              border: "0.5px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "22px",
                fontWeight: 500,
                color: stat.color,
                lineHeight: 1,
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                color: "var(--color-text-muted)",
                marginTop: "4px",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Proportion bar */}
      {total > 0 && (
        <div
          style={{
            height: "3px",
            borderRadius: "2px",
            background: "var(--color-bg-muted)",
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div style={{ width: `${(counts.positive / total) * 100}%`, background: "var(--color-positive)", transition: "width 0.5s ease" }} />
          <div style={{ width: `${(counts.negative / total) * 100}%`, background: "var(--color-negative)", transition: "width 0.5s ease" }} />
          <div style={{ width: `${(counts.neutral  / total) * 100}%`, background: "var(--color-neutral)",  transition: "width 0.5s ease" }} />
        </div>
      )}

      {/* Table */}
      <div
        style={{
          border: "0.5px solid var(--color-border)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "40px 1fr 140px 80px",
            padding: "10px 16px",
            background: "var(--color-bg-surface)",
            borderBottom: "0.5px solid var(--color-border)",
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            color: "var(--color-text-muted)",
            fontWeight: 500,
          }}
        >
          <span>#</span>
          <span>Sentence</span>
          <span>Sentiment</span>
          <span>Status</span>
        </div>

        {/* Rows */}
        <div style={{ maxHeight: "400px", overflowY: "auto" }}>
          {results.map((row, idx) => (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "40px 1fr 140px 80px",
                padding: "11px 16px",
                borderBottom: idx < results.length - 1 ? "0.5px solid var(--color-border-subtle)" : "none",
                alignItems: "center",
                background: idx % 2 === 0 ? "var(--color-bg-base)" : "var(--color-bg-surface)",
                transition: "background 0.1s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--color-bg-elevated)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = idx % 2 === 0 ? "var(--color-bg-base)" : "var(--color-bg-surface)"; }}
            >
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "var(--color-text-muted)" }}>
                {String(idx + 1).padStart(2, "0")}
              </span>

              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  color: "var(--color-text-primary)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  paddingRight: "12px",
                }}
                title={row.sentence}
              >
                {row.sentence || "—"}
              </span>

              <span>
                {row.sentiment ? (
                  <SentimentBadge sentiment={row.sentiment} size="sm" />
                ) : (
                  <span style={{ fontSize: "12px", color: "var(--color-text-muted)", fontFamily: "var(--font-sans)" }}>—</span>
                )}
              </span>

              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: row.status === "OK" ? "var(--color-positive)" : "var(--color-negative)",
                }}
              >
                {row.status === "OK" ? "OK" : "Failed"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}