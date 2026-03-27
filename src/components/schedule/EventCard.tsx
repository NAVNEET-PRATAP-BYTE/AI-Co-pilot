"use client";

export interface EventProps {
  id: string;
  title: string;
  time: string;
  type: 'Meeting' | 'Public Event' | 'Internal';
  location: string;
  duration: string;
}

export function EventCard({ event }: { event: EventProps }) {
  const isPublic = event.type === 'Public Event';
  const isMeeting = event.type === 'Meeting';

  return (
    <div className="flex gap-4 group">
      <div className="w-20 text-right pt-2">
        <span className="text-xs font-bold text-slate-500">{event.time}</span>
        <div className="text-[10px] text-slate-400 font-medium">{event.duration}</div>
      </div>
      <div className="relative">
        <div className={`w-3 h-3 rounded-full mt-2.5 z-10 relative ${isPublic ? 'bg-primary-container ring-4 ring-primary-fixed' : isMeeting ? 'bg-secondary ring-4 ring-secondary-fixed' : 'bg-slate-300 ring-4 ring-slate-100'}`}></div>
        <div className="absolute top-4 bottom-[-2rem] left-1.5 w-0.5 bg-surface-container group-last:hidden"></div>
      </div>
      <div className={`flex-1 p-4 rounded-xl border transition-colors cursor-pointer ${isPublic ? 'bg-primary-fixed/30 border-primary-container/20 hover:border-primary-container/50' : 'bg-white border-surface-container hover:border-secondary/30'}`}>
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-sm font-bold text-[#0D1B2A]">{event.title}</h4>
          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${isPublic ? 'bg-primary-fixed text-primary' : isMeeting ? 'bg-secondary-fixed text-secondary' : 'bg-slate-100 text-slate-500'}`}>
            {event.type}
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium font-mono">
          <span className="material-symbols-outlined text-[14px]">location_on</span>
          {event.location}
        </div>
      </div>
    </div>
  );
}
