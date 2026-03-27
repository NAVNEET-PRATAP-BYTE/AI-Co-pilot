"use client";

import { SchemeGrid } from "@/components/schemes/SchemeGrid";
import { Card } from "@/components/ui/Primitives";

export default function SchemesPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Development Schemes</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Monitor the implementation progress of state and central programs.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-primary-container text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:opacity-90 transition-opacity flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            New Initiative
          </button>
        </div>
      </div>

      <Card className="p-4 flex flex-col md:flex-row gap-4 items-center justify-between bg-surface-container-low border border-surface-container shadow-sm">
        <div className="flex-1 w-full relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            type="text" 
            placeholder="Search schemes by name or ID..." 
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-container outline-none transition-shadow"
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 focus:ring-2 focus:ring-primary-container outline-none">
            <option>All Categories</option>
            <option>Infrastructure</option>
            <option>Water Supply</option>
            <option>Housing</option>
            <option>Healthcare</option>
          </select>
          <select className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 focus:ring-2 focus:ring-primary-container outline-none">
            <option>Status</option>
            <option>On Track</option>
            <option>Delayed</option>
            <option>Completed</option>
          </select>
        </div>
      </Card>

      <SchemeGrid />
    </div>
  );
}
