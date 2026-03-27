"use client";

import { Card } from "@/components/ui/Primitives";

export function IssueCategoriesPie() {
  return (
    <Card className="p-8">
      <h3 className="text-sm font-bold text-on-surface mb-8">Issue Categories Distribution</h3>
      <div className="flex items-center gap-10 h-[220px] justify-center">
        <div className="relative w-[200px] h-[200px]">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" fill="transparent" r="40" stroke="#4059aa" strokeDasharray="251.2" strokeDashoffset="0" strokeWidth="20"></circle>
            <circle cx="50" cy="50" fill="transparent" r="40" stroke="#ff8c00" strokeDasharray="251.2" strokeDashoffset="163" strokeLinecap="butt" strokeWidth="20"></circle>
            <circle cx="50" cy="50" fill="transparent" r="40" stroke="#9dabbf" strokeDasharray="251.2" strokeDashoffset="220" strokeLinecap="butt" strokeWidth="20"></circle>
          </svg>
        </div>
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded-sm bg-[#4059aa]"></div>
            <span className="text-[11px] font-bold text-slate-600 uppercase">Roads</span>
            <span className="text-[11px] font-black ml-auto">35%</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded-sm bg-[#ff8c00]"></div>
            <span className="text-[11px] font-bold text-slate-600 uppercase">Water</span>
            <span className="text-[11px] font-black ml-auto">28%</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded-sm bg-[#9dabbf]"></div>
            <span className="text-[11px] font-bold text-slate-600 uppercase">Power</span>
            <span className="text-[11px] font-black ml-auto">18%</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded-sm bg-slate-200"></div>
            <span className="text-[11px] font-bold text-slate-600 uppercase">Health</span>
            <span className="text-[11px] font-black ml-auto">12%</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
