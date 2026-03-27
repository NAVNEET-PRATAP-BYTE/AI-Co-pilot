"use client";

import { useState } from "react";
import { SpeechParamsPanel } from "@/components/speech/SpeechParamsPanel";
import { SpeechEditor } from "@/components/speech/SpeechEditor";
import type { SpeechParams } from "@/components/speech/SpeechParamsPanel";

export default function SpeechPage() {
  const [content, setContent] = useState("<p>Your generated speech will appear here...</p>");
  const [title, setTitle] = useState("New Speech Draft");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (params: SpeechParams) => {
    setIsGenerating(true);
    setContent("<p className='animate-pulse'>AI is drafting your speech...</p>");
    try {
      const res = await fetch("/api/ai/speech-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (data.speech) {
        setContent(data.speech.replace(/\n/g, '<br/>'));
        setTitle(`${params.event} - ${params.topic}`);
      } else {
        setContent("<p class='text-error'>Failed to generate speech. Please try again.</p>");
      }
    } catch (error) {
      setContent("<p class='text-error'>Error connecting to AI service.</p>");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen -m-12 overflow-hidden">
      <SpeechParamsPanel onGenerate={handleGenerate} />
      <SpeechEditor title={title} content={content} isGenerating={isGenerating} />
    </div>
  );
}
