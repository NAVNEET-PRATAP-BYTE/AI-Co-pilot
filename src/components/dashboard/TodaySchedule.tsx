"use client";

import { Card } from "@/components/ui/Primitives";

const events = [
  { title: "Infrastructure Review Meeting", location: "Conference Room A, Secretariat", time: "2:00 PM", color: "bg-secondary" },
  { title: "Public Grievance Hearing", location: "Citizen Interaction Cell", time: "4:30 PM", color: "bg-amber-500" },
  { title: "Phone Call: District Collector", location: "Regarding NH24 Incident", time: "6:00 PM", color: "bg-slate-400" },
  { title: "Evening News Briefing", location: "AI Synthesis Review", time: "8:30 PM", color: "bg-slate-200", future: true },
];

export function TodaySchedule() {
  return (
    <Card className="flex flex-col h-[380px]">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-sm font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary" data-icon="schedule">schedule</span>
          Agenda: Today
        </h4>
        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">May 24, 2024</span>
      </div>
      <div className="flex-1 relative space-y-6">
        <div className="absolute left-1.5 top-0 bottom-0 w-[2px] bg-slate-100"></div>
        {events.map((event, i) => (
          <div key={i} className={`relative pl-8 group ${event.future ? 'opacity-40' : ''}`}>
            <div className={`absolute left-0 top-1 w-3 h-3 rounded-full ${event.color} border-2 border-white group-hover:scale-125 transition-transform z-10`}></div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-on-surface">{event.title}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{event.location}</p>
              </div>
              <span className="text-[10px] font-mono font-bold text-secondary">{event.time}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
