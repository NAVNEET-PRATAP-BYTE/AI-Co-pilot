"use client";

import { Card } from "@/components/ui/Primitives";
import { MapMyIndiaView } from "@/components/map/GoogleMapView";

export function ConstituencyMiniMap() {
  return (
    <Card className="overflow-hidden flex flex-col h-[380px] p-0">
      <div className="p-4 flex items-center justify-between border-b border-surface-container">
        <h4 className="text-sm font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary" data-icon="map">map</span>
          Heatmap Analysis
        </h4>
        <span className="text-[10px] font-bold bg-secondary/10 text-secondary px-2 py-0.5 rounded uppercase">Lucknow East</span>
      </div>
      <div className="flex-1 bg-surface-container relative w-full h-[250px] overflow-hidden">
        <MapMyIndiaView className="absolute inset-0 w-full h-full" />
      </div>
      <div className="p-4 bg-white flex gap-2 overflow-x-auto no-scrollbar">
        {[
          { label: "Roadblock (3)", color: "bg-error", textColor: "text-error", bg: "bg-red-50" },
          { label: "Protest (1)", color: "bg-amber-500", textColor: "text-amber-600", bg: "bg-amber-50" },
          { label: "Project (5)", color: "bg-secondary", textColor: "text-secondary", bg: "bg-blue-50" },
        ].map((tag, i) => (
          <div key={i} className={`flex items-center gap-1.5 px-3 py-1 ${tag.bg} rounded-full border border-surface-container-high whitespace-nowrap`}>
            <span className={`w-1.5 h-1.5 ${tag.color} rounded-full`}></span>
            <span className={`text-[9px] font-bold ${tag.textColor} uppercase`}>{tag.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
