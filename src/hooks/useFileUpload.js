import { useState, useCallback } from "react";
import { analyzeFile } from "../services/sentimentService";

export function useFileUpload() {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const upload = useCallback(async () => {
    if (!file) return;

    setStatus("loading");
    setResults(null);
    setApiError(null);

    try {
      const data = await analyzeFile(file);

      if (data.error) {
        setApiError(data.error);
        setStatus("error");
      } else {
        setResults(data.results || []);
        setStatus("success");
      }
    } catch (err) {
      setApiError(err.message || "Upload failed");
      setStatus("error");
    }
  }, [file]);

  const reset = useCallback(() => {
    setFile(null);
    setResults(null);
    setApiError(null);
    setStatus("idle");
  }, []);

  const handleFileChange = useCallback((selectedFile) => {
    setFile(selectedFile);
    setResults(null);
    setApiError(null);
    setStatus("idle");
  }, []);

  return { file, handleFileChange, results, apiError, status, upload, reset };
}
