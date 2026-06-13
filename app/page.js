"use client";
import React, { useState } from "react";

export default function HomePage() {
  const [prompt, setPrompt] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateQuiz = async () => {
    if (!prompt.trim()) {
      setError("Please enter a quiz topic.");
      return;
    }
    setLoading(true);
    setQuiz(null);
    setError("");
    try {
      const res = await fetch("/api/generateQuiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      if (data.quiz) setQuiz(data.quiz);
      else setError(data.error || "Quiz generation failed.");
    } catch {
      setError("Server error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <main style={{ maxWidth: 600, margin: "0 auto" }}>
      <h1>AI Quiz Generator</h1>
      <input
        type="text"
        placeholder="Enter quiz topic"
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
        style={{ width: "70%", padding: "0.5em" }}
      />
      <button onClick={handleGenerateQuiz} disabled={loading} style={{ marginLeft: 10 }}>
        {loading ? "Generating..." : "Generate Quiz"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {quiz && (
        <div>
          <h2>Quiz:</h2>
          {quiz.map((q, idx) => (
            <div key={idx}>
              <strong>Q{idx + 1}:</strong> {q.question}
              <ul>
                {q.options.map((opt, i) => (
                  <li key={i}>{opt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
