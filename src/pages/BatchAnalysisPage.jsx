import { useBatchAnalysis } from "../hooks/useBatchAnalysis";
import { BatchResultsTable } from "../components/BatchResultsTable";
import { Spinner } from "../components/Spinner";
import { StatusMessage } from "../components/StatusMessage";
import { PageHeader } from "../components/PageHeader";

// Loading skeleton rows
function TableSkeleton() {
  return (
    <div
      style={{
        border: "1px solid var(--color-border-subtle)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "10px 16px",
          background: "var(--color-bg-muted)",
          borderBottom: "1px solid var(--color-border)",
          height: "38px",
        }}
        className="skeleton"
      />
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          style={{
            padding: "14px 16px",
            borderBottom:
              i < 3 ? "1px solid var(--color-border-subtle)" : "none",
            background:
              i % 2 === 0 ? "var(--color-bg-surface)" : "var(--color-bg-elevated)",
            display: "flex",
            gap: "16px",
            alignItems: "center",
          }}
        >
          <div className="skeleton" style={{ height: "10px", width: "24px", flexShrink: 0 }} />
          <div className="skeleton" style={{ height: "10px", flex: 1 }} />
          <div className="skeleton" style={{ height: "22px", width: "80px", flexShrink: 0 }} />
          <div className="skeleton" style={{ height: "10px", width: "40px", flexShrink: 0 }} />
        </div>
      ))}
    </div>
  );
}

export default function BatchAnalysisPage() {
  const { input, setInput, results, apiError, status, analyze, reset } =
    useBatchAnalysis();

  const lineCount = input
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean).length;

  const isLoading = status === "loading";
  const canSubmit = lineCount > 0 && !isLoading;

  return (
    <div>
      <PageHeader
        tag="▤ MODE / BATCH"
        title="Batch Analysis"
        subtitle="Enter one sentence per line. All sentences will be analyzed in a single request and results displayed in the table below."
      />

      {/* Input card */}
      <div
        style={{
          padding: "24px",
          background: "var(--color-bg-surface)",
          border: "1px solid var(--color-border-subtle)",
          borderRadius: "var(--radius-xl)",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <label
          htmlFor="batch-input"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.12em",
            color: "var(--color-text-muted)",
            fontWeight: 700,
          }}
        >
          SENTENCES — ONE PER LINE
        </label>

        <textarea
          id="batch-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`I love this product!\nThe shipping was extremely slow.\nThe packaging was adequate.`}
          rows={8}
          disabled={isLoading}
          style={{
            width: "100%",
            padding: "14px 16px",
            background: "var(--color-bg-base)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-md)",
            color: "var(--color-text-primary)",
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            lineHeight: 1.7,
            resize: "vertical",
            outline: "none",
            transition: "border-color 0.15s ease",
            minHeight: "160px",
            maxHeight: "400px",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "var(--color-amber)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "var(--color-border)";
          }}
        />

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "var(--color-text-muted)",
            }}
          >
            {lineCount} sentence{lineCount !== 1 ? "s" : ""} detected
          </span>

          <div style={{ display: "flex", gap: "8px" }}>
            {(input.length > 0 || results) && (
              <button
                onClick={reset}
                disabled={isLoading}
                style={{
                  padding: "8px 16px",
                  background: "transparent",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.06em",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = "var(--color-text-secondary)";
                  e.target.style.color = "var(--color-text-primary)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = "var(--color-border)";
                  e.target.style.color = "var(--color-text-secondary)";
                }}
              >
                CLEAR
              </button>
            )}

            <button
              onClick={analyze}
              disabled={!canSubmit}
              className="btn-primary"
              style={{
                padding: "8px 24px",
                background: canSubmit
                  ? "var(--color-amber)"
                  : "var(--color-bg-muted)",
                border: "1px solid transparent",
                borderRadius: "var(--radius-md)",
                color: canSubmit ? "#0b0b0e" : "var(--color-text-muted)",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                cursor: canSubmit ? "pointer" : "not-allowed",
                transition: "all 0.15s ease",
              }}
            >
              {isLoading ? "RUNNING..." : `RUN BATCH →`}
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {status === "loading" && <TableSkeleton />}

      {status === "error" && (
        <StatusMessage
          type="error"
          message={apiError || "An unexpected error occurred."}
        />
      )}

      {status === "success" && results && (
        <BatchResultsTable results={results} />
      )}

      {status === "idle" && (
        <div
          style={{
            padding: "20px 24px",
            border: "1px dashed var(--color-border)",
            borderRadius: "var(--radius-lg)",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            color: "var(--color-text-muted)",
            lineHeight: 1.7,
          }}
        >
          <span style={{ color: "var(--color-amber)", marginRight: "8px" }}>
            ◆
          </span>
          Results table will appear here after analysis. Each row shows the
          sentence, its classified sentiment, and processing status.
        </div>
      )}
    </div>
  );
}
