"use client";

import { Card } from "@/components/ui/Primitives";

const mockedLines = [
  { time: "00:04", speaker: "Councilor", text: "Good afternoon everyone. Let's start the review of Ward 12 road project." },
  { time: "00:15", speaker: "Engineer Sharma", text: "Sir, the primary challenge is the drainage block near Sector 4 junction." },
  { time: "00:42", speaker: "Representative", text: "The residents are concerned about the upcoming monsoon season." },
  { time: "01:05", speaker: "Councilor", text: "I understand. Sharma, can we expedite the culvert construction?" },
];

export function TranscriptViewer({ live = false }) {
  return (
    <Card className="flex flex-col h-[500px]">
      <div className="p-4 border-b border-surface-container flex justify-between items-center bg-surface-container-low/50">
        <h4 className="text-sm font-bold flex items-center gap-2">
          <span className={live ? "w-2 h-2 bg-error rounded-full animate-pulse" : ""}></span>
          Live Transcription
        </h4>
        <div className="flex gap-2">
          <button className="p-1 px-3 bg-white text-[10px] font-bold rounded-md border border-slate-200">Export</button>
          <button className="p-1 px-3 bg-white text-[10px] font-bold rounded-md border border-slate-200">Copy</button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar bg-[#FAFBFF]">
        {mockedLines.map((line, i) => (
          <div key={i} className="flex gap-4">
            <span className="text-[10px] font-mono text-slate-400 mt-1">{line.time}</span>
            <div className="space-y-1 flex-1">
              <p className="text-[10px] font-black text-secondary tracking-wider uppercase">{line.speaker}</p>
              <p className="text-xs font-medium text-slate-600 leading-relaxed bg-white p-3 rounded-xl shadow-sm border border-surface-container/50">{line.text}</p>
            </div>
          </div>
        ))}
        {live && (
          <div className="flex gap-4 animate-pulse">
            <span className="text-[10px] font-mono text-slate-300 mt-1">--:--</span>
            <div className="space-y-1 flex-1">
              <div className="w-20 h-2 bg-slate-100 rounded-full"></div>
              <div className="w-full h-10 bg-slate-50 rounded-xl"></div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
