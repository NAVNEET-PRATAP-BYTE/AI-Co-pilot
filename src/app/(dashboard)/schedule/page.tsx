"use client";

import { useState } from "react";
import { CalendarView } from "@/components/schedule/CalendarView";
import { Card } from "@/components/ui/Primitives";
import type { EventProps } from "@/components/schedule/EventCard";

export default function SchedulePage() {
  const [events, setEvents] = useState<EventProps[]>([]);

  const handleNewAppointment = () => {
    const newEvent: EventProps = {
      id: Date.now().toString(),
      title: "Ad-hoc User Generated Meeting",
      time: "03:00 PM",
      duration: "1h",
      type: "Meeting",
      location: "Office 2B",
    };
    setEvents([...events, newEvent]);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Schedule Manager</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage daily itineraries, meetings, and public events.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleNewAppointment} className="bg-primary-container text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:opacity-90 transition-opacity flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">edit_calendar</span>
            New Appointment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <CalendarView events={events} />
        </div>
        
        <div className="lg:col-span-1 space-y-8">
          <Card className="p-6 bg-[#0D1B2A] text-white overflow-hidden relative">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/20 blur-2xl rounded-full"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary-fixed-dim">auto_awesome</span>
                <h4 className="text-sm font-black uppercase tracking-widest text-primary-fixed-dim">AI Schedule Brief</h4>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                Your afternoon is heavily packed. The Ward 12 Meeting usually overruns by 20 minutes based on historical data. 
              </p>
              <div className="p-3 bg-white/10 rounded-lg border border-white/5">
                <p className="text-[11px] font-bold text-white mb-1 tracking-wider uppercase">Suggestion</p>
                <p className="text-xs text-slate-400">Leave early for the Water Treatment Plant to avoid the bypass traffic.</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 border-t-4 border-error">
            <h4 className="text-sm font-black text-[#0D1B2A] uppercase tracking-widest mb-4">Upcoming Deadlines</h4>
            <div className="space-y-4">
              {[
                { task: "Submit Q3 Budget Proposal", due: "Tomorrow, 5:00 PM" },
                { task: "Sign off on Security Audit docs", due: "Friday, 12:00 PM" },
              ].map((dl, i) => (
                <div key={i} className="flex gap-3 items-start border-b border-surface-container pb-3 last:border-0 last:pb-0">
                  <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-error"></div>
                  <div>
                    <p className="text-xs font-bold text-[#0D1B2A]">{dl.task}</p>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5 font-bold">DUE: {dl.due}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
