"use client";

import { Card } from "@/components/ui/Primitives";

export function ResolutionGauge() {
  return (
    <Card className="p-8 justify-between flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8">
        <h3 className="text-sm font-bold text-on-surface">Complaint Resolution Rate</h3>
        <span className="material-symbols-outlined text-slate-400 cursor-pointer">more_horiz</span>
      </div>
      <div className="relative w-[220px] h-[220px] flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" fill="transparent" r="40" stroke="#F4F6FB" strokeWidth="12"></circle>
          <circle cx="50" cy="50" fill="transparent" r="40" stroke="#16A34A" strokeDasharray="251.2" strokeDashoffset="50.24" strokeLinecap="round" strokeWidth="12"></circle>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-black text-[#0D1B2A]">80%</span>
          <span className="text-xs text-[#9CA3AF] font-bold tracking-tight">THIS MONTH</span>
        </div>
      </div>
      <div className="mt-8 text-[11px] font-bold text-slate-500 bg-surface-container-low px-6 py-2.5 rounded-full uppercase tracking-wider">
        Target: <span className="text-on-surface">85%</span> | Prev: <span className="text-on-surface">74%</span>
      </div>
    </Card>
  );
}
