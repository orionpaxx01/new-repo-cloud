import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getOpenAIQuiz(prompt) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o",  // or your preferred model
    messages: [{
      role: "user",
      content:
        `Create a quiz on: "${prompt}". 5 questions, each has 4 options and the correct answer. Give only JSON: 
        [{"question":"...","options":["a","b","c","d"],"answer":"..."}]`
    }]
  });
  let content = completion.choices[0].message.content.trim();
  // Try to parse only the JSON part if model adds prose
  const jsonMatch = content.match(/\[.*\]/s);
  if (!jsonMatch) throw new Error("No JSON found in response.");
  return JSON.parse(jsonMatch[0]);
}
