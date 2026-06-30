import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY missing in environment");
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function analyzeIssue(description: string) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
Return ONLY JSON:
{
  "severity": number,
  "category": "road|electricity|water|sanitation|safety|other",
  "urgency": "low|medium|high",
  "reasoning": "one line"
}

Input:
${description}
`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(text);
  } catch (err: unknown) {
    console.error("Gemini error:", err);
    throw new Error("AI processing failed");
  }
}