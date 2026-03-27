import { NextResponse } from 'next/server';
// @ts-expect-error - pdf-parse has no default export definition
import pdfParse from 'pdf-parse';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    let extractedText = "";

    if (file.type === 'application/pdf') {
      const data = await pdfParse(buffer);
      extractedText = data.text;
    } else if (file.type.includes('text') || file.name.endsWith('.md') || file.name.endsWith('.csv')) {
      extractedText = buffer.toString('utf-8');
    } else {
      return NextResponse.json({ error: "Unsupported file type. Please upload PDF or Text documents." }, { status: 400 });
    }

    // Limit text length to prevent breaking context windows unnecessarily on huge files
    // Gemini 1.5 Pro handles 1M+ tokens, but we keep it reasonable for MVP cost/speed.
    const truncatedText = extractedText.substring(0, 150000); 

    return NextResponse.json({ 
      success: true, 
      filename: file.name,
      extractedText: truncatedText
    });

  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to process document" }, { status: 500 });
  }
}
