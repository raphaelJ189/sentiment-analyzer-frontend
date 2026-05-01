const BASE_URL = "http://localhost:8080/api/sentiment";

/**
 * Analyzes a single text string.
 * @param {string} text
 * @returns {Promise<{ sentiment: string | null, error: string | null }>}
 */
export async function analyzeSingle(text) {
  const res = await fetch(`${BASE_URL}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    throw new Error(`Server error: ${res.status}`);
  }

  return res.json();
}

/**
 * Analyzes a batch of sentences (JSON array).
 * @param {string[]} sentences
 * @returns {Promise<{ results: Array, error: string | null }>}
 */
export async function analyzeBatch(sentences) {
  const res = await fetch(`${BASE_URL}/batch`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sentences),
  });

  if (!res.ok) {
    throw new Error(`Server error: ${res.status}`);
  }

  return res.json();
}

/**
 * Uploads a text file for batch analysis.
 * @param {File} file
 * @returns {Promise<{ results: Array, error: string | null }>}
 */
export async function analyzeFile(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Server error: ${res.status}`);
  }

  return res.json();
}
