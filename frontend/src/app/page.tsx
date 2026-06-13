"use client";

import { useState } from "react";
import { predict } from "@/lib/api";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    const res = await predict(input);
    if (res.error) {
      setError(res.error);
    } else {
      setResult(res.results);
    }
    setLoading(false);
  }

  return (
    <main className="max-w-2xl mx-auto p-8 space-y-8">
      <h1 className="text-3xl font-bold">MilpitasHacks Starter</h1>
      <p className="text-gray-400 text-sm">
        Next.js ↔ Flask ↔ HuggingFace
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          className="w-full bg-gray-800 rounded-lg p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
          placeholder="Enter text to run through the AI model..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-6 py-2 rounded-lg font-semibold transition"
        >
          {loading ? "Running..." : "Run Model"}
        </button>
      </form>

      {error && (
        <div className="bg-red-900/50 border border-red-500 rounded-lg p-4 text-red-300">
          {error}
        </div>
      )}

      {result !== null && (
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-sm font-semibold text-gray-400 mb-2">Result</h2>
          <pre className="text-green-300 text-sm overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </main>
  );
}
