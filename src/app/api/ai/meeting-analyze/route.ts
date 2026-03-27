import { NextResponse } from 'next/server';
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.groq_api || "" });
const DEFAULT_MODEL = "llama-3.3-70b-versatile";

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    if (!transcript) {
      return NextResponse.json({ error: "Transcript is required" }, { status: 400 });
    }

    const prompt = `You are an AI meeting assistant for a government official.
Analyze the following meeting transcript. You must reply EXACTLY with valid JSON. Do not include markdown ticks, do not include any other text.
Format required:
{
  "summary": "A 3-5 sentence executive summary of the meeting.",
  "actionItems": [
    { "text": "Task description", "owner": "Name of person responsible", "due": "Due date or 'ASAP'", "priority": "High/Medium/Low/Critical" }
  ]
}

TRANSCRIPT:
${transcript}`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: DEFAULT_MODEL,
      response_format: { type: "json_object" },
      temperature: 0.1,
    });

    const resultText = completion.choices[0]?.message?.content || "{}";
    const data = JSON.parse(resultText);

    return NextResponse.json(data);

  } catch (error: any) {
    console.error('Groq Meeting Analysis Error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze meeting' },
      { status: 500 }
    );
  }
}
