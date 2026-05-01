import { useRef, useState } from "react";
import { useFileUpload } from "../hooks/useFileUpload";
import { BatchResultsTable } from "../components/BatchResultsTable";
import { StatusMessage } from "../components/StatusMessage";
import { PageHeader } from "../components/PageHeader";

// Drop zone states
function DropZone({ file, onFileSelect, disabled }) {
  const inputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  function handleDrop(e) {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) onFileSelect(dropped);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave() {
    setIsDragOver(false);
  }

  function handleInputChange(e) {
    const selected = e.target.files[0];
    if (selected) onFileSelect(selected);
  }

  const borderColor = isDragOver
    ? "var(--color-amber)"
    : file
    ? "rgba(245,158,11,0.3)"
    : "var(--color-border)";

  const bgColor = isDragOver
    ? "var(--color-amber-glow)"
    : file
    ? "rgba(245,158,11,0.04)"
    : "var(--color-bg-base)";

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => !disabled && inputRef.current?.click()}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="File upload drop zone"
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !disabled) {
          inputRef.current?.click();
        }
      }}
      style={{
        padding: "40px 24px",
        border: `2px dashed ${borderColor}`,
        borderRadius: "var(--radius-xl)",
        background: bgColor,
        textAlign: "center",
        cursor: disabled ? "default" : "pointer",
        transition: "all 0.2s ease",
        userSelect: "none",
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".txt,.csv,.tsv"
        style={{ display: "none" }}
        onChange={handleInputChange}
        disabled={disabled}
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        style={{
          fontSize: "32px",
          marginBottom: "16px",
          opacity: isDragOver ? 1 : 0.5,
          transition: "opacity 0.2s ease",
          color: isDragOver
            ? "var(--color-amber)"
            : file
            ? "var(--color-amber)"
            : "var(--color-text-muted)",
        }}
      >
        {file ? "◉" : isDragOver ? "⬆" : "▤"}
      </div>

      {file ? (
        <div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              color: "var(--color-amber)",
              fontWeight: 700,
              marginBottom: "4px",
              wordBreak: "break-all",
            }}
          >
            {file.name}
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--color-text-muted)",
            }}
          >
            {(file.size / 1024).toFixed(1)} KB — click to replace
          </div>
        </div>
      ) : (
        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "15px",
              fontWeight: 700,
              color: "var(--color-text-primary)",
              marginBottom: "6px",
            }}
          >
            {isDragOver ? "Drop it here" : "Drop a file or click to browse"}
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--color-text-muted)",
              lineHeight: 1.6,
            }}
          >
            Accepts .txt, .csv, .tsv — one sentence per line
          </div>
        </div>
      )}
    </div>
  );
}

// Skeleton rows for loading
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
        style={{ padding: "10px 16px", height: "38px", background: "var(--color-bg-muted)" }}
        className="skeleton"
      />
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          style={{
            padding: "14px 16px",
            borderBottom:
              i < 4 ? "1px solid var(--color-border-subtle)" : "none",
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

export default function FileUploadPage() {
  const { file, handleFileChange, results, apiError, status, upload, reset } =
    useFileUpload();

  const isLoading = status === "loading";
  const canUpload = !!file && !isLoading;

  return (
    <div>
      <PageHeader
        tag="⬆ MODE / UPLOAD"
        title="File Upload"
        subtitle="Upload a .txt file with one sentence per line. The backend will analyze each line and return a full result table."
      />

      {/* Drop zone card */}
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
        <DropZone
          file={file}
          onFileSelect={handleFileChange}
          disabled={isLoading}
        />

        {/* Footer actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "8px",
          }}
        >
          {(file || results) && (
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
            onClick={upload}
            disabled={!canUpload}
            className="btn-primary"
            style={{
              padding: "8px 24px",
              background: canUpload
                ? "var(--color-amber)"
                : "var(--color-bg-muted)",
              border: "1px solid transparent",
              borderRadius: "var(--radius-md)",
              color: canUpload ? "#0b0b0e" : "var(--color-text-muted)",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              cursor: canUpload ? "pointer" : "not-allowed",
              transition: "all 0.15s ease",
            }}
          >
            {isLoading ? "UPLOADING..." : "UPLOAD & ANALYZE →"}
          </button>
        </div>
      </div>

      {/* Result states */}
      {status === "loading" && <TableSkeleton />}

      {status === "error" && (
        <StatusMessage
          type="error"
          message={apiError || "Upload failed. Please try again."}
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
          Results will appear here after upload. Tip — your file must have one
          sentence per line, UTF-8 encoded.
        </div>
      )}
    </div>
  );
}
