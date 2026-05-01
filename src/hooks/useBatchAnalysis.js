import { useState, useCallback } from "react";
import { analyzeBatch } from "../services/sentimentService";

export function useBatchAnalysis() {
  const [input, setInput] = useState(""); // raw textarea text (one sentence per line)
  const [results, setResults] = useState(null); // Array<BatchSentenceResult>
  const [apiError, setApiError] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const analyze = useCallback(async () => {
    const sentences = input
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (sentences.length === 0) return;

    setStatus("loading");
    setResults(null);
    setApiError(null);

    try {
      const data = await analyzeBatch(sentences);

      if (data.error) {
        setApiError(data.error);
        setStatus("error");
      } else {
        setResults(data.results || []);
        setStatus("success");
      }
    } catch (err) {
      setApiError(err.message || "Request failed");
      setStatus("error");
    }
  }, [input]);

  const reset = useCallback(() => {
    setInput("");
    setResults(null);
    setApiError(null);
    setStatus("idle");
  }, []);

  return { input, setInput, results, apiError, status, analyze, reset };
}
