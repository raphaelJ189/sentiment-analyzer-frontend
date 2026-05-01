import { SentimentBadge } from "./SentimentBadge";

/**
 * BatchResultsTable
 * Renders a full batch analysis results table with stats bar.
 *
 * @param {{ results: Array<{ sentence: string, sentiment: string, status: string }> }} props
 */
export function BatchResultsTable({ results }) {
  if (!results || results.length === 0) {
    return (
      <div
        style={{
          padding: "40px",
          textAlign: "center",
          color: "var(--color-text-muted)",
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          border: "1px dashed var(--color-border)",
          borderRadius: "var(--radius-lg)",
        }}
      >
        <div style={{ fontSize: "28px", marginBottom: "12px", opacity: 0.4 }}>
          ◌
        </div>
        No results to display
      </div>
    );
  }

  // Summary counts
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
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Stats bar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "8px",
        }}
      >
        {[
          { label: "TOTAL", value: total, color: "var(--color-text-secondary)" },
          { label: "POSITIVE", value: counts.positive, color: "var(--color-positive)" },
          { label: "NEGATIVE", value: counts.negative, color: "var(--color-negative)" },
          { label: "NEUTRAL", value: counts.neutral, color: "var(--color-neutral)" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              padding: "12px",
              background: "var(--color-bg-elevated)",
              border: "1px solid var(--color-border-subtle)",
              borderRadius: "var(--radius-md)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "22px",
                fontWeight: 700,
                color: stat.color,
                lineHeight: 1,
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                color: "var(--color-text-muted)",
                marginTop: "4px",
                letterSpacing: "0.1em",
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
            height: "4px",
            borderRadius: "2px",
            background: "var(--color-bg-muted)",
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div
            style={{
              width: `${(counts.positive / total) * 100}%`,
              background: "var(--color-positive)",
              transition: "width 0.5s ease",
            }}
          />
          <div
            style={{
              width: `${(counts.negative / total) * 100}%`,
              background: "var(--color-negative)",
              transition: "width 0.5s ease",
            }}
          />
          <div
            style={{
              width: `${(counts.neutral / total) * 100}%`,
              background: "var(--color-neutral)",
              transition: "width 0.5s ease",
            }}
          />
        </div>
      )}

      {/* Table */}
      <div
        style={{
          border: "1px solid var(--color-border-subtle)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
        }}
      >
        {/* Table header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "40px 1fr 130px 80px",
            padding: "10px 16px",
            background: "var(--color-bg-muted)",
            borderBottom: "1px solid var(--color-border)",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.1em",
            color: "var(--color-text-muted)",
            fontWeight: 700,
          }}
        >
          <span>#</span>
          <span>SENTENCE</span>
          <span>SENTIMENT</span>
          <span>STATUS</span>
        </div>

        {/* Table rows */}
        <div
          style={{
            maxHeight: "400px",
            overflowY: "auto",
          }}
        >
          {results.map((row, idx) => (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "40px 1fr 130px 80px",
                padding: "12px 16px",
                borderBottom:
                  idx < results.length - 1
                    ? "1px solid var(--color-border-subtle)"
                    : "none",
                alignItems: "center",
                background:
                  idx % 2 === 0
                    ? "var(--color-bg-surface)"
                    : "var(--color-bg-elevated)",
                transition: "background 0.15s ease",
                gap: "8px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-bg-muted)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  idx % 2 === 0
                    ? "var(--color-bg-surface)"
                    : "var(--color-bg-elevated)";
              }}
            >
              {/* Index */}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: "var(--color-text-muted)",
                }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>

              {/* Sentence */}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--color-text-primary)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  paddingRight: "8px",
                }}
                title={row.sentence}
              >
                {row.sentence || "—"}
              </span>

              {/* Sentiment badge */}
              <span>
                {row.sentiment ? (
                  <SentimentBadge sentiment={row.sentiment} size="sm" />
                ) : (
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--color-text-muted)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    —
                  </span>
                )}
              </span>

              {/* Status */}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  letterSpacing: "0.06em",
                  color:
                    row.status === "OK"
                      ? "var(--color-positive)"
                      : "var(--color-negative)",
                  fontWeight: 700,
                }}
              >
                {row.status === "OK" ? "✓ OK" : "✕ FAIL"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
