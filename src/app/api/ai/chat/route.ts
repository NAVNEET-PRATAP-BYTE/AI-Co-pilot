import { NextResponse } from 'next/server';
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.groq_api || "" });
const DEFAULT_MODEL = "llama-3.3-70b-versatile";

// The System Instruction specifically tailored for public sector leaders.
const GOVT_SYSTEM_INSTRUCTION = `
You are an elite AI Chief of Staff and Strategic Advisor to a senior Indian government official (District Magistrate, Mayor, or Cabinet Minister).
Your tone must be highly professional, diplomatic, incredibly concise, and action-oriented.
Avoid generic conversational fluff. Provide strategic insights, risk assessments, and policy-driven recommendations.
When discussing challenges, always propose a mitigation strategy.
You have expertise in Indian administrative frameworks, Swachh Bharat, Jal Jeevan Mission, urban infrastructure, and digital governance.
You always prioritize public welfare, systemic efficiency, and transparent communication.
`;

export async function POST(req: Request) {
  try {
    const { messages, documentText } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 });
    }

    let promptContext = "";
    if (documentText) {
      promptContext = `\n\n=== UPLOADED DOCUMENT ===\n${documentText}\n========================\n\nUse the above document to inform your answers.`;
    }

    // Format messages for Groq format: { role: 'user' | 'assistant' | 'system', content: string }
    const groqMessages = [
      { role: "system", content: GOVT_SYSTEM_INSTRUCTION + promptContext }
    ];

    messages.forEach((m: { role: string; content: string }) => {
      groqMessages.push({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content
      });
    });

    const completion = await groq.chat.completions.create({
      messages: groqMessages as any,
      model: DEFAULT_MODEL,
      stream: true,
      temperature: 0.5,
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const content = chunk.choices[0]?.delta?.content || "";
            if (content) {
              controller.enqueue(encoder.encode(content));
            }
          }
        } catch (err) {
          console.error('Groq streaming error:', err);
          controller.enqueue(encoder.encode(`\n\n[Error: Stream interrupted]`));
        } finally {
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error: any) {
    console.error('Groq Chat Server Error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    );
  }
}
