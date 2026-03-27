"use client";

import { Card } from "@/components/ui/Primitives";
import { EventCard } from "./EventCard";
import type { EventProps } from "./EventCard";

export function CalendarView({ events }: { events: EventProps[] }) {
  return (
    <Card className="p-8 pb-12 overflow-hidden flex flex-col bg-surface-container-lowest">
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-surface-container">
        <div className="flex gap-6 items-center">
          <div className="text-center">
            <h3 className="text-3xl font-black text-primary">24</h3>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">October</span>
          </div>
          <div className="w-px h-10 bg-surface-container"></div>
          <div>
            <h4 className="text-base font-bold text-[#0D1B2A]">Today&apos;s Itinerary</h4>
            <p className="text-xs text-slate-500 font-medium">{events.length} Scheduled Appointments</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="p-2 border border-slate-200 rounded-lg material-symbols-outlined text-slate-400 cursor-pointer hover:bg-slate-50">chevron_left</span>
          <span className="p-2 border border-slate-200 rounded-lg material-symbols-outlined text-slate-400 cursor-pointer hover:bg-slate-50">chevron_right</span>
        </div>
      </div>
      <div className="space-y-6 flex-1 pr-4">
        {events.length === 0 ? (
          <div className="p-10 text-center border-2 border-dashed border-slate-200 rounded-2xl text-slate-400">
            <span className="material-symbols-outlined text-4xl mb-2">event_busy</span>
            <p className="font-bold">No appointments scheduled.</p>
            <p className="text-xs">Click 'New Appointment' to start managing your day.</p>
          </div>
        ) : (
          events.map((ev) => (
            <EventCard key={ev.id} event={ev} />
          ))
        )}
      </div>
    </Card>
  );
}
