import { useState, useCallback } from "react";
import { analyzeSingle } from "../services/sentimentService";

export function useSingleAnalysis() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null); // { sentiment, error }
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const analyze = useCallback(async () => {
    if (!text.trim()) return;

    setStatus("loading");
    setResult(null);

    try {
      const data = await analyzeSingle(text.trim());

      if (data.error) {
        setResult({ sentiment: null, error: data.error });
        setStatus("error");
      } else {
        setResult({ sentiment: data.sentiment, error: null });
        setStatus("success");
      }
    } catch (err) {
      setResult({ sentiment: null, error: err.message || "Request failed" });
      setStatus("error");
    }
  }, [text]);

  const reset = useCallback(() => {
    setText("");
    setResult(null);
    setStatus("idle");
  }, []);

  return { text, setText, result, status, analyze, reset };
}
