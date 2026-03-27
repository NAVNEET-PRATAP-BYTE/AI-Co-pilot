import { NextResponse } from "next/server";
import { generateContent } from "@/lib/ai/gemini";
import { newsAnalysisPrompt } from "@/lib/ai/prompts/newsAnalysisPrompts";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, snippet, source, publishedAt, leaderInfo } = body;

    const leader = leaderInfo || {
      name: "Navneet Pratap",
      designation: "Administrator",
      constituency: "Lucknow East",
      district: "Lucknow",
      state: "Uttar Pradesh",
    };

    const prompt = newsAnalysisPrompt(
      leader.name,
      leader.designation,
      leader.constituency,
      leader.district,
      leader.state,
      title,
      snippet,
      source,
      publishedAt
    );

    const responseText = await generateContent(prompt, "flash");
    
    // Basic extraction if the model returns markdown code block
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    const analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : null;

    if (!analysis) {
      return NextResponse.json({ error: "Failed to analyze news" }, { status: 500 });
    }

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("News analysis error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
