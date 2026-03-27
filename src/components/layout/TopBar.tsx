"use client";

import { useState, useEffect } from "react";

export function TopBar() {
  const [dateTimeStr, setDateTimeStr] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const dayName = now.toLocaleDateString("en-IN", { weekday: "long" });
      const dateStr = now.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
      const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
      setDateTimeStr(`${dayName}, ${dateStr} · ${timeStr}`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 right-0 left-64 h-20 bg-white/80 backdrop-blur-xl z-40 flex items-center justify-between px-12 border-b border-surface-container-high transition-all">
      <div className="flex items-center gap-8">
        <div className="relative group">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 group-focus-within:text-primary-container">search</span>
          <input
            type="text"
            className="w-[360px] pl-12 pr-4 py-2.5 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-container/20 transition-all placeholder:text-slate-400"
            placeholder="Search insights, documents, or names..."
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button className="relative w-10 h-10 flex items-center justify-center text-slate-500 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 w-4 h-4 bg-error text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-white">3</span>
        </button>
        <button className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">help_outline</span>
        </button>
        <div className="h-8 w-[1px] bg-slate-200"></div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-slate-400 text-sm">schedule</span>
          <span className="text-sm font-bold text-on-surface tabular-nums">{dateTimeStr || "Loading..."}</span>
        </div>
      </div>
    </header>
  );
}
