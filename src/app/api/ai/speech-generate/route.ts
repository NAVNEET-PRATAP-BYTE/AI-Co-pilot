import { NextRequest, NextResponse } from "next/server";
import { generateSpeech } from "@/lib/ai/gemini";

export async function POST(req: NextRequest) {
  try {
    const { event, topic, points, tone, duration, language } = await req.json();

    if (!event || !topic) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const speech = await generateSpeech({
      event,
      topic,
      points,
      tone,
      duration,
      language
    });

    return NextResponse.json({ speech });
  } catch (error: unknown) {
    console.error("Speech generation error:", error);
    return NextResponse.json({ error: "Failed to generate speech" }, { status: 500 });
  }
}
