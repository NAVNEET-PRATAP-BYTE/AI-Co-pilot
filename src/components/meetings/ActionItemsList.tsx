"use client";

import { Card } from "@/components/ui/Primitives";

export interface ActionItem {
  text: string;
  owner: string;
  due: string;
  priority: string;
}

export function ActionItemsList({ actions = [] }: { actions?: ActionItem[] }) {
  return (
    <Card className="p-6 h-full flex flex-col">
      <h4 className="text-sm font-black text-on-surface uppercase tracking-wider mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-secondary" data-icon="task_alt">task_alt</span>
        Extraction: Action Items
      </h4>
      <div className="space-y-3 flex-1 overflow-y-auto no-scrollbar">
        {actions.length === 0 ? (
           <div className="p-6 text-center text-sm font-medium text-slate-400 border border-dashed border-slate-200 rounded-xl">
             No action items extracted yet.
           </div>
        ) : (
          actions.map((action, i) => (
            <div key={i} className="p-4 bg-white border border-surface-container rounded-xl shadow-sm hover:border-secondary transition-all group">
              <div className="flex justify-between items-start mb-2">
                <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${action.priority.toLowerCase() === 'critical' ? 'bg-red-50 text-error' : action.priority.toLowerCase() === 'high' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-secondary'}`}>
                  {action.priority}
                </span>
                <span className="text-[10px] font-bold text-slate-400 font-mono">DUE: {action.due}</span>
              </div>
              <p className="text-xs font-bold text-on-surface mb-3 group-hover:text-secondary transition-colors">{action.text}</p>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[10px]" data-icon="person">person</span>
                </div>
                <span className="text-[10px] font-bold text-slate-500">{action.owner}</span>
              </div>
            </div>
          ))
        )}
      </div>
      <button className="mt-6 w-full py-2 bg-secondary text-white text-[10px] font-bold rounded-md uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-secondary/20">
        <span className="material-symbols-outlined text-sm" data-icon="sync">sync</span>
        Sync to Tasks
      </button>
    </Card>
  );
}
