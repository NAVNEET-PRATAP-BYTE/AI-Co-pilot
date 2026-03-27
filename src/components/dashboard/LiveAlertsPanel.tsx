"use client";

import { Card } from "@/components/ui/Primitives";

const alerts = [
  { text: "Major road collapse near National Highway 24 junction.", color: "bg-error", hoverColor: "group-hover:text-error", time: "10:24 AM", priority: 1 },
  { text: "Massive traffic gridlock reported in Central Market area.", color: "bg-amber-500", hoverColor: "group-hover:text-amber-600", time: "11:10 AM", priority: 2 },
  { text: "PM Awas Yojna disbursement target achieved for Ward 12.", color: "bg-emerald-500", hoverColor: "group-hover:text-emerald-600", time: "12:05 PM", priority: 3 },
];

export function LiveAlertsPanel() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-error rounded-full animate-ping opacity-25"></div>
            <div className="relative w-3 h-3 bg-error rounded-full"></div>
          </div>
          <h4 className="text-sm font-black tracking-tighter uppercase">Live Intelligence</h4>
        </div>
        <span className="text-[10px] font-mono text-slate-400">REAL-TIME</span>
      </div>
      <div className="space-y-4">
        {alerts.map((alert, i) => (
          <div key={i} className="flex gap-4 p-3 hover:bg-surface-container-low rounded-xl transition-colors cursor-pointer group">
            <div className={`w-1.5 h-auto ${alert.color} rounded-full`}></div>
            <div>
              <p className={`text-xs font-bold transition-colors ${alert.hoverColor}`}>{alert.text}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-1">{alert.time} • PRIORITY {alert.priority}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
