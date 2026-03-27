import Groq from "groq-sdk";

if (!process.env.groq_api) {
  console.error("CRITICAL: groq_api API key is not set in .env");
}

const groq = new Groq({ apiKey: process.env.groq_api || "" });
// Llama 3 8b or 70b is usually excellent and extremely fast on Groq
const DEFAULT_MODEL = "llama-3.3-70b-versatile";

export async function generateContent(prompt: string) {
  if (!process.env.groq_api) {
    throw new Error("groq_api API key is missing from environment.");
  }

  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: DEFAULT_MODEL,
  });

  return completion.choices[0]?.message?.content || "";
}

export async function generateSpeech({
  event,
  topic,
  points,
  tone,
  duration,
  language,
}: {
  event: string;
  topic: string;
  points: string[];
  tone: string;
  duration: string;
  language: string;
}) {
  if (!process.env.groq_api) {
    throw new Error("groq_api API key is missing from environment.");
  }

  const prompt = `You are a professional speechwriter for a senior Indian public official (like a District Magistrate, Mayor, or MP).
  
Write a speech with the following parameters:
- Event: ${event}
- Topic: ${topic}
- Key Points to cover: ${points.join(", ")}
- Tone: ${tone}
- Target Duration: ${duration}
- Language: ${language}

CRITICAL RULES:
1. You MUST generate ONLY the HTML code wrapped neatly.
2. Structure the HTML using beautifully crafted structural elements like <h3>, <p>, <ul>, <strong> for emphasis.
3. Incorporate deep Indian cultural and administrative context. Start with a respectful salutation suitable for the region. Include an acknowledgment of the collective effort (Jan Bhagidari). End with an inspiring, visionary closing.
4. Do NOT output markdown ticks (like \`\`\`html). Output pure valid raw HTML strings.
5. Emphasize the points logically. Keep it persuasive.`;

  const completion = await groq.chat.completions.create({
    messages: [
      { role: "system", content: "You are a professional government speechwriter." },
      { role: "user", content: prompt }
    ],
    model: DEFAULT_MODEL,
    temperature: 0.7,
  });

  return completion.choices[0]?.message?.content || "";
}
