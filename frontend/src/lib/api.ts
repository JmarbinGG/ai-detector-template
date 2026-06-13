const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:5001";

type PredictResponse = {
  results?: unknown[];
  error?: string;
};

/**
 * Send text to the Flask /api/ai/predict endpoint.
 * Swap `input` for `inputs` (array) for batch inference.
 */
export async function predict(input: string): Promise<PredictResponse> {
  const res = await fetch(`${BACKEND_URL}/api/ai/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    return err as PredictResponse;
  }

  return res.json();
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/health`);
    return res.ok;
  } catch {
    return false;
  }
}
