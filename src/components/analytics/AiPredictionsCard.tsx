"use client";

import { Card } from "@/components/ui/Primitives";

export function AiPredictionsCard() {
  return (
    <div className="xl:col-span-5 bg-white rounded-xl shadow-sm border-t-[4px] border-[#FF8C00] overflow-hidden flex flex-col border-x border-b border-surface-container">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="material-symbols-outlined text-[#FF8C00] text-xl">psychology</span>
          <h3 className="text-base font-black text-[#0D1B2A] tracking-tight">Predictive Intelligence</h3>
        </div>
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-8">90-Day Rolling Forecast Engine</p>
        <div className="space-y-5">
          <div className="bg-surface-container-low/50 p-5 rounded-lg border border-surface-container transition-all hover:bg-surface-container/50">
            <div className="flex justify-between items-start mb-2">
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-green-600">trending_up</span>
                <p className="text-sm font-bold text-[#0D1B2A]">15% Projected Spike in Water Complaints</p>
              </div>
              <span className="bg-green-100 text-green-700 text-[9px] px-2.5 py-1 rounded font-black uppercase tracking-widest">High Confidence</span>
            </div>
            <p className="text-[12px] leading-relaxed text-slate-600 ml-9">Seasonal maintenance delay expected in Sector 4. Recommend proactive tank cleaning and community notifications.</p>
          </div>
          <div className="bg-surface-container-low/50 p-5 rounded-lg border border-surface-container transition-all hover:bg-surface-container/50">
            <div className="flex justify-between items-start mb-2">
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-error">error_outline</span>
                <p className="text-sm font-bold text-[#0D1B2A]">Public Lighting Reliability Risk</p>
              </div>
              <span className="bg-primary-fixed text-on-primary-fixed-variant text-[9px] px-2.5 py-1 rounded font-black uppercase tracking-widest">Medium Risk</span>
            </div>
            <p className="text-[12px] leading-relaxed text-slate-600 ml-9">Cluster of issues detected in Ward 7. High probability of grid instability during peak evening hours (18:00-22:00).</p>
          </div>
        </div>
      </div>
      <div className="mt-auto bg-[#0D1B2A] p-8 text-white">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-bold text-green-400 tracking-tight uppercase">Constituency Performance Score: IMPROVING <span className="material-symbols-outlined align-middle ml-1 text-sm">trending_up</span></span>
          <span className="font-mono text-2xl font-black">84%</span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div className="bg-green-500 h-full w-[84%] shadow-[0_0_12px_rgba(34,197,94,0.4)]"></div>
        </div>
      </div>
    </div>
  );
}
