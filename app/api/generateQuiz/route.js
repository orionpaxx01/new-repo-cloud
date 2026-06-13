import { NextResponse } from "next/server";
import { getOpenAIQuiz } from "@/lib/openai";

export async function POST(req) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return NextResponse.json({ error: "Prompt required." }, { status: 400 });
    }
    const quiz = await getOpenAIQuiz(prompt);
    if (!Array.isArray(quiz)) throw new Error("Invalid quiz format from OpenAI.");
    // Optional: store to MongoDB here if needed
    return NextResponse.json({ quiz }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Server error." }, { status: 500 });
  }
}
