"use client";

import { Card } from "@/components/ui/Primitives";

const distribution = [
  { label: "Road Infrastructure", percent: 35 },
  { label: "Water & Sanitation", percent: 28 },
  { label: "Power Supply", percent: 18 },
  { label: "Health Services", percent: 12 },
];

export function GrievanceDistribution() {
  return (
    <Card className="flex flex-col h-[380px]">
      <h4 className="text-sm font-bold flex items-center gap-2 mb-6">
        <span className="material-symbols-outlined text-primary-container" data-icon="bar_chart">bar_chart</span>
        Grievance Distribution
      </h4>
      <div className="flex-1 space-y-6">
        {distribution.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-[11px] font-bold mb-2">
              <span className="text-slate-500 uppercase">{item.label}</span>
              <span className="font-mono text-on-surface">{item.percent}%</span>
            </div>
            <div className="h-3 bg-surface-container rounded-full overflow-hidden">
              <div 
                className="h-full bg-secondary rounded-full transition-all duration-1000" 
                style={{ width: `${item.percent}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-4 text-[11px] font-bold text-secondary hover:text-blue-700 transition-colors flex items-center justify-center gap-1 py-2 bg-surface-container-low rounded-xl">
        View Detailed Analytics
        <span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
      </button>
    </Card>
  );
}
