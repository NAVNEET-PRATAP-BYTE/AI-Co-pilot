"use client";

import { Card } from "@/components/ui/Primitives";

export function SatisfactionGauge() {
  return (
    <Card className="p-8 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8">
        <h3 className="text-sm font-bold text-on-surface">Citizen Satisfaction</h3>
        <span className="material-symbols-outlined text-slate-400 cursor-pointer">info</span>
      </div>
      <div className="relative w-[220px] h-[220px] flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" fill="transparent" r="40" stroke="#F4F6FB" strokeWidth="12"></circle>
          <circle cx="50" cy="50" fill="transparent" r="40" stroke="#D97706" strokeDasharray="251.2" strokeDashoffset="55.26" strokeLinecap="round" strokeWidth="12"></circle>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-black text-[#D97706]">78%</span>
          <span className="text-[10px] text-[#9CA3AF] font-bold text-center px-4 uppercase tracking-tight">Needs Improvement</span>
        </div>
      </div>
      <button className="mt-8 text-[11px] font-black text-[#ff8c00] hover:underline flex items-center gap-1 uppercase tracking-widest">
        Analytics Deep Dive <span className="material-symbols-outlined text-sm">arrow_forward</span>
      </button>
    </Card>
  );
}
