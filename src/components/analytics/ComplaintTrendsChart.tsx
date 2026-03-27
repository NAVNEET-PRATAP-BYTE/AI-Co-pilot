"use client";

import { Card } from "@/components/ui/Primitives";

export function ComplaintTrendsChart() {
  return (
    <Card className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-sm font-bold text-on-surface">Complaint Trends (6 Months)</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-slate-800"></div><span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Total</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500"></div><span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Resolved</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-error"></div><span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Escalated</span></div>
        </div>
      </div>
      <div className="h-[300px] w-full relative">
        {/* Background Grid */}
        <div className="absolute inset-0 flex flex-col justify-between">
          <div className="h-[1px] w-full bg-slate-200"></div>
          <div className="h-[1px] w-full bg-slate-200"></div>
          <div className="h-[1px] w-full bg-slate-200"></div>
          <div className="h-[1px] w-full bg-slate-200"></div>
          <div className="h-[1px] w-full bg-slate-200"></div>
        </div>
        {/* Chart Viz */}
        <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
          <path d="M0 200 Q 20% 150, 40% 180 T 70% 120 T 100% 80" fill="none" stroke="#0D1B2A" strokeWidth="4"></path>
          <path d="M0 240 Q 20% 210, 40% 230 T 70% 180 T 100% 140" fill="none" stroke="#22C55E" strokeWidth="4"></path>
          <path d="M0 270 Q 20% 260, 40% 275 T 70% 265 T 100% 250" fill="none" stroke="#EF4444" strokeDasharray="5" strokeWidth="3"></path>
        </svg>
        {/* Tooltip */}
        <div className="absolute top-[35%] right-[25%] bg-white p-4 rounded-xl shadow-xl border border-surface-container z-10 w-36">
          <p className="text-[9px] font-black text-slate-400 mb-2 uppercase tracking-widest">February Analysis</p>
          <div className="space-y-1.5">
            <div className="flex justify-between font-bold text-[11px]"><span>Total Tickets</span><span>210</span></div>
            <div className="flex justify-between font-bold text-[11px] text-green-600"><span>Resolved</span><span>175</span></div>
          </div>
        </div>
        {/* X-Axis Labels */}
        <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">
          <span>October</span><span>November</span><span>December</span><span>January</span><span>February</span><span>March</span>
        </div>
      </div>
    </Card>
  );
}
