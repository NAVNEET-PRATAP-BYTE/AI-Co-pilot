"use client";

import { Card } from "@/components/ui/Primitives";

export interface SchemeProps {
  id: string;
  title: string;
  category: string;
  progress: number;
  budget: string;
  beneficiaries: string;
  status: "On Track" | "Delayed" | "Completed";
}

export function SchemeCard({ scheme }: { scheme: SchemeProps }) {
  const isDelayed = scheme.status === "Delayed";
  const isCompleted = scheme.status === "Completed";
  
  return (
    <Card className="p-6 flex flex-col h-full bg-white border border-surface-container hover:border-primary-container transition-colors cursor-pointer group shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-[10px] uppercase font-black tracking-widest text-[#4059aa] bg-[#4059aa]/10 px-2.5 py-1 rounded">
            {scheme.category}
          </span>
          <h3 className="text-sm font-bold text-[#0D1B2A] mt-3 group-hover:text-primary transition-colors">{scheme.title}</h3>
        </div>
        <span className="material-symbols-outlined text-slate-300">more_vert</span>
      </div>
      
      <div className="space-y-4 mb-6 flex-1">
        <div className="flex justify-between text-xs font-medium text-slate-600">
          <span>Target Beneficiaries</span>
          <span className="font-bold text-[#0D1B2A]">{scheme.beneficiaries}</span>
        </div>
        <div className="flex justify-between text-xs font-medium text-slate-600">
          <span>Allocated Budget</span>
          <span className="font-bold text-[#0D1B2A]">{scheme.budget}</span>
        </div>
      </div>
      
      <div className="mt-auto space-y-2">
        <div className="flex justify-between text-[11px] font-bold">
          <span className="uppercase tracking-wider text-slate-500">Implementation</span>
          <span className={isDelayed ? 'text-error' : 'text-green-600'}>{scheme.progress}%</span>
        </div>
        <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full ${isDelayed ? 'bg-error' : isCompleted ? 'bg-green-500' : 'bg-primary-container'}`} 
            style={{ width: `${scheme.progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-2 pt-2 border-t border-surface-container text-[10px] font-black uppercase tracking-widest text-slate-400">
          <span>Status</span>
          <span className={isDelayed ? 'text-error' : isCompleted ? 'text-green-600' : 'text-slate-600'}>
            {scheme.status}
          </span>
        </div>
      </div>
    </Card>
  );
}
