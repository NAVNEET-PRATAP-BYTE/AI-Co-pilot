"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";

export function SpeechEditor({ title, content, isGenerating }: { title: string, content: string, isGenerating?: boolean }) {
  const [localTitle, setLocalTitle] = useState(title);

  return (
    <section className="w-[65%] bg-white flex flex-col h-full">
      {/* Editor Header */}
      <div className="px-10 py-6 border-b border-surface-container flex justify-between items-end">
        <div className="space-y-1 flex-1">
          <input 
            className="text-3xl font-black text-on-surface w-full border-none focus:ring-0 p-0 placeholder-slate-300" 
            type="text" 
            value={localTitle}
            onChange={(e) => setLocalTitle(e.target.value)}
          />
          <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm" data-icon="calendar_today">calendar_today</span> 24 Oct 2023</span>
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm" data-icon="timer">timer</span> Est. 8:45 reading time</span>
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm" data-icon="translate">translate</span> Hindi (Neutral)</span>
          </div>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/20 text-primary font-bold text-sm hover:bg-primary/5 transition-all whitespace-nowrap">
          <span className="material-symbols-outlined text-lg" data-icon="visibility">visibility</span>
          Teleprompter
        </button>
      </div>

      {/* Toolbar */}
      <div className="px-10 py-3 bg-surface-container-low border-b border-surface-container flex items-center justify-between">
        <div className="flex items-center gap-1">
          {["B", "I", "U"].map(btn => (
            <button key={btn} className="p-2 hover:bg-surface-container rounded-md text-slate-600 font-bold">{btn}</button>
          ))}
          <div className="w-px h-6 bg-slate-200 mx-2"></div>
          {["H1", "H2"].map(btn => (
            <button key={btn} className="p-2 hover:bg-surface-container rounded-md text-slate-600 font-bold text-sm">{btn}</button>
          ))}
          <div className="w-px h-6 bg-slate-200 mx-2"></div>
          <button className="p-2 hover:bg-surface-container rounded-md text-slate-600"><span className="material-symbols-outlined text-lg" data-icon="format_list_bulleted">format_list_bulleted</span></button>
          <button className="p-2 hover:bg-surface-container rounded-md text-slate-600"><span className="material-symbols-outlined text-lg" data-icon="format_quote">format_quote</span></button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Saving to Cloud...</span>
          <div className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
        </div>
      </div>

      {/* Editor Canvas */}
      <div className="flex-1 bg-[#FAFBFF] p-16 overflow-y-auto no-scrollbar">
        <div className="max-w-2xl mx-auto space-y-8 font-mono text-[17px] leading-relaxed text-slate-800">
          {isGenerating && (
            <p className="text-primary-container font-bold border-l-4 border-primary-container pl-4 mb-8 italic animate-pulse">
              AI Synthesis in progress: Drafting content...
            </p>
          )}
          
          <div className="whitespace-pre-wrap outline-none" contentEditable dangerouslySetInnerHTML={{ __html: content }} />
          
          {isGenerating && (
            <div className="flex items-center gap-2 text-primary-container font-black animate-pulse">
              <span>Generating Insight...</span>
              <span className="w-1 h-5 bg-primary-container"></span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Strip */}
      <footer className="h-20 border-t border-surface-container bg-white px-10 flex items-center gap-6">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Recent Drafts</span>
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
          {["Public Meeting - Delhi", "Independence Day 2023", "G20 Welcome", "Health Mission", "Infrastructure"].map(draft => (
            <button key={draft} className="whitespace-nowrap px-4 py-1.5 bg-surface-container text-slate-600 rounded-full text-xs font-bold hover:bg-surface-container-high transition-colors">
              {draft}
            </button>
          ))}
        </div>
      </footer>
    </section>
  );
}
