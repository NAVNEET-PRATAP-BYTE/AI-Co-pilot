"use client";

import { Card } from "@/components/ui/Primitives";

export function AnalyticsStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-sm group hover:bg-surface-container-low transition-colors cursor-pointer border border-surface-container">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2">Total Complaints (Month)</p>
        <div className="flex items-end justify-between">
          <h2 className="text-4xl font-black text-on-surface">247</h2>
          <span className="text-error font-bold flex items-center text-sm">
            <span className="material-symbols-outlined text-sm">trending_up</span> 12%
          </span>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm group hover:bg-surface-container-low transition-colors cursor-pointer border border-surface-container">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2">Resolved</p>
        <div className="flex items-end justify-between">
          <h2 className="text-4xl font-black text-on-surface">198</h2>
          <span className="text-secondary font-bold flex items-center text-sm">
            <span className="material-symbols-outlined text-sm">check_circle</span> 80%
          </span>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm group hover:bg-surface-container-low transition-colors cursor-pointer border border-surface-container">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2">Active Projects</p>
        <div className="flex items-end justify-between">
          <h2 className="text-4xl font-black text-on-surface">12</h2>
          <div className="w-24 h-2 bg-surface-container rounded-full overflow-hidden mb-1">
            <div className="bg-primary-container h-full w-[65%]"></div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm group hover:bg-surface-container-low transition-colors cursor-pointer border border-surface-container">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-2">Budget Used</p>
        <div className="flex items-end justify-between">
          <h2 className="text-4xl font-black text-on-surface">₹1.36Cr</h2>
          <span className="text-slate-500 text-xs font-medium">of ₹2.0Cr</span>
        </div>
      </div>
    </div>
  );
}
