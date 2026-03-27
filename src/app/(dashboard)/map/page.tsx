"use client";

import { MapMyIndiaView } from "@/components/map/GoogleMapView";
import { MapSidebar } from "@/components/map/MapSidebar";

export default function LiveMapPage() {
  return (
    <div className="space-y-6 -mx-2 sm:-mx-4 lg:-mx-4">
      <div className="flex justify-between items-end px-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Constituency Live Map</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Real-time visualization of incidents, traffic, and citizen crowd density.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative group w-64">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
            <input 
              className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-12 pr-4 focus:ring-2 focus:ring-primary-container outline-none text-sm placeholder:text-slate-400 transition-all font-medium h-10 shadow-sm" 
              placeholder="Search ward, locality..." 
              type="text"
            />
          </div>
        </div>
      </div>

      <div className="flex w-full items-stretch">
        <MapMyIndiaView />
        <MapSidebar />
      </div>
    </div>
  );
}
