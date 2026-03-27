"use client";

import { useState } from "react";
import { MeetingRecorder } from "@/components/meetings/MeetingRecorder";
import { TranscriptViewer } from "@/components/meetings/TranscriptViewer";
import { MeetingSummaryCard } from "@/components/meetings/MeetingSummaryCard";
import { ActionItemsList, ActionItem } from "@/components/meetings/ActionItemsList";

export default function MeetingsPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [summary, setSummary] = useState<string>("");
  const [actionItems, setActionItems] = useState<ActionItem[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleStopRecording = async (transcript: string) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/ai/meeting-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });
      
      if (res.ok) {
        const data = await res.json();
        setSummary(data.summary || "Summary generation failed.");
        setActionItems(data.actionItems || []);
      }
    } catch (err) {
      console.error(err);
      setSummary("Error connecting to intelligence server.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Intelligent Recorder</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Transcribe and synthesize constituency sessions in real-time.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-xs text-slate-600 hover:bg-slate-50 transition-colors">Session History</button>
          <button className="px-5 py-2.5 bg-secondary text-white rounded-xl font-bold text-xs shadow-lg shadow-secondary/20 hover:opacity-90 transition-opacity">Schedule New</button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 items-stretch">
        <div className="col-span-4 h-full relative">
          <MeetingRecorder onStop={handleStopRecording} />
          {isAnalyzing && (
            <div className="absolute inset-0 bg-white/80 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm z-10">
               <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
               <p className="text-sm font-bold text-primary animate-pulse">Analyzing transcript with Groq Llama 3...</p>
            </div>
          )}
        </div>
        <div className="col-span-8 h-full">
          <TranscriptViewer live={false} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <MeetingSummaryCard summary={summary} />
        <ActionItemsList actions={actionItems} />
      </div>
    </div>
  );
}
