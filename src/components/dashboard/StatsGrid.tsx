"use client";

import { Card } from "@/components/ui/Primitives";

const stats = [
  { label: "Pending Complaints", value: "24", trend: "3 NEW TODAY", color: "text-error", bg: "bg-red-50", icon: "feedback" },
  { label: "Critical Issues", value: "03", trend: "1 FROM YESTERDAY", color: "text-error", bg: "bg-red-50", icon: "emergency" },
  { label: "Meetings Today", value: "05", trend: "NEXT: 2:00 PM", color: "text-secondary", bg: "bg-blue-50", icon: "calendar_month" },
  { label: "Docs to Review", value: "12", trend: "3 UPLOADED TODAY", color: "text-amber-600", bg: "bg-amber-50", icon: "file_copy" },
];

export function StatsGrid() {
  return (
    <section className="grid grid-cols-4 gap-6 mb-10">
      {stats.map((stat, i) => (
        <Card key={i} className="hover:shadow-md transition-shadow group p-6">
          <div className="flex justify-between items-start mb-4">
            <div className={stat.bg + " p-2.5 rounded-xl"}>
              <span className={"material-symbols-outlined " + stat.color} data-icon={stat.icon}>{stat.icon}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">{stat.label}</span>
              <div className={"flex items-center justify-end gap-1 " + stat.color}>
                <span className="text-xs font-bold font-mono">{stat.trend}</span>
              </div>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-4xl font-black font-mono text-on-surface">{stat.value}</span>
            <div className="h-10 w-24 bg-surface-container-low rounded flex items-end px-1 py-1">
              <div className="w-full h-full flex items-end gap-1">
                {[2, 3, 2, 4, 5].map((h, j) => (
                  <div 
                    key={j} 
                    className={stat.color.replace('text-', 'bg-') + " w-full h-" + h + "/5 rounded-t opacity-40"}
                    style={{ height: `${(h/5)*100}%` }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </section>
  );
}
