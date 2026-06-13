"use client";
import React from "react";

export default function QuizPage({ searchParams }) {
  // Optionally: fetch quiz by ID/code for join/host pattern
  // demo version here
  return (
    <div>
      <h1>Quiz Room</h1>
      <p>Quiz code: {searchParams?.code || "none"}</p>
      {/* Add quiz display and joining logic here */}
      <p>This can be expanded for multi-user or hosted quizzes.</p>
    </div>
  );
}
