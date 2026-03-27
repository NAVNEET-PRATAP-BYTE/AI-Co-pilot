"use client";

import { Card } from "@/components/ui/Primitives";

export function ComplaintFilterBar() {
  return (
    <Card className="p-4 flex flex-col md:flex-row gap-4 items-center justify-between bg-surface-container-low border border-surface-container shadow-sm">
      <div className="flex-1 w-full relative">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input 
          type="text" 
          placeholder="Search by ID, keyword, or citizen name..." 
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-container outline-none transition-shadow"
        />
      </div>
      <div className="flex gap-4 w-full md:w-auto">
        <select className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 focus:ring-2 focus:ring-primary-container outline-none">
          <option>All Categories</option>
          <option>Roads & Infrastructure</option>
          <option>Water Supply</option>
          <option>Sanitation & Waste</option>
          <option>Public Safety</option>
        </select>
        <select className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 focus:ring-2 focus:ring-primary-container outline-none">
          <option>All Statuses</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
          <option>Escalated</option>
        </select>
        <button className="bg-surface-container text-slate-600 px-4 py-3 rounded-xl hover:bg-surface-container-high transition-colors font-bold text-sm flex items-center gap-2 border border-slate-200 shadow-sm">
          <span className="material-symbols-outlined text-[18px]">filter_list</span>
          More Filters
        </button>
      </div>
    </Card>
  );
}
