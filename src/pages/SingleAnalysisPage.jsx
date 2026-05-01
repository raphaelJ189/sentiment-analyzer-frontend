import { useSingleAnalysis } from "../hooks/useSingleAnalysis";
import { SentimentBadge } from "../components/SentimentBadge";
import { Spinner } from "../components/Spinner";
import { StatusMessage } from "../components/StatusMessage";
import { PageHeader } from "../components/PageHeader";

// Skeleton for loading state
function ResultSkeleton() {
  return (
    <div
      style={{
        padding: "24px",
        background: "var(--color-bg-elevated)",
        border: "1px solid var(--color-border-subtle)",
        borderRadius: "var(--radius-lg)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <div className="skeleton" style={{ height: "12px", width: "80px" }} />
      <div className="skeleton" style={{ height: "32px", width: "140px" }} />
      <div className="skeleton" style={{ height: "10px", width: "200px" }} />
    </div>
  );
}

// Result card
function SingleResultCard({ sentiment }) {
  return (
    <div
      className="animate-fade-in"
      style={{
        padding: "24px",
        background: "var(--color-bg-elevated)",
        border: "1px solid var(--color-border-subtle)",
        borderRadius: "var(--radius-lg)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          letterSpacing: "0.12em",
          color: "var(--color-text-muted)",
          fontWeight: 700,
        }}
      >
        ANALYSIS RESULT
      </div>

      <SentimentBadge sentiment={sentiment} size="lg" />

      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          color: "var(--color-text-muted)",
          lineHeight: 1.6,
        }}
      >
        Classified via Stanford CoreNLP pipeline — sentiment/parse annotators
      </div>
    </div>
  );
}

export default function SingleAnalysisPage() {
  const { text, setText, result, status, analyze, reset } = useSingleAnalysis();

  const isLoading = status === "loading";
  const canSubmit = text.trim().length > 0 && !isLoading;

  function handleKeyDown(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      if (canSubmit) analyze();
    }
  }

  return (
    <div>
      <PageHeader
        tag="◉ MODE / SINGLE"
        title="Text Analysis"
        subtitle="Enter a sentence or paragraph. The engine will classify its overall sentiment using Stanford NLP."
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
        {/* Textarea label */}
        <label
          htmlFor="single-input"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.12em",
            color: "var(--color-text-muted)",
            fontWeight: 700,
          }}
        >
          INPUT TEXT
        </label>

        <textarea
          id="single-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. The product exceeded all my expectations and I couldn't be happier."
          rows={5}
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
            minHeight: "120px",
            maxHeight: "320px",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "var(--color-amber)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "var(--color-border)";
          }}
        />

        {/* Char count + hint */}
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
            {text.length} chars — Ctrl+Enter to analyze
          </span>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "8px" }}>
            {(text.length > 0 || result) && (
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
              {isLoading ? "ANALYZING..." : "ANALYZE →"}
            </button>
          </div>
        </div>
      </div>

      {/* Result states */}
      {status === "loading" && <ResultSkeleton />}

      {status === "success" && result?.sentiment && (
        <SingleResultCard sentiment={result.sentiment} />
      )}

      {status === "error" && (
        <StatusMessage
          type="error"
          message={result?.error || "An unexpected error occurred."}
        />
      )}

      {/* Idle hint */}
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
          Result will appear here. Supports Positive, Negative, Neutral,
          Very Positive, Very Negative classifications.
        </div>
      )}
    </div>
  );
}
