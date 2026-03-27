"use client";

export function MapSidebar() {
  return (
    <aside className="w-[340px] bg-white border border-slate-200 border-l-0 rounded-r-2xl h-[calc(100vh-8rem)] min-h-[800px] overflow-y-auto z-40 shadow-sm flex flex-col">
      {/* Section 1: Selected Location & AI */}
      <div className="border-b border-surface-container">
        <button className="w-full flex items-center justify-between p-6 text-left group">
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">Selected Location</span>
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">remove</span>
        </button>
        <div className="px-6 pb-6 space-y-4">
            <div>
                <h3 className="text-sm font-semibold text-[#0D1B2A]">Ward 12, Naya Chowk</h3>
                <div className="flex gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-red-50 text-error text-[10px] font-bold rounded">High congestion</span>
                    <span className="px-2 py-0.5 bg-orange-50 text-orange-700 text-[10px] font-bold rounded">85% capacity</span>
                </div>
            </div>
            {/* AI Insight Card */}
            <div className="bg-orange-50/50 border-l-[3px] border-primary-container p-4 rounded-r-xl">
                <div className="flex items-center gap-2 mb-1 text-primary-container">
                    <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>smart_toy</span>
                    <p className="text-[11px] font-black uppercase tracking-tight">AI Insight</p>
                </div>
                <p className="text-xs text-primary leading-relaxed font-mono">
                    Rush hour peak expected in 45 mins. Redirecting Ward 12 outflow to Bypass 4 suggested to mitigate gridlock.
                </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <button className="py-2.5 px-3 bg-secondary bg-opacity-10 text-secondary font-bold text-[11px] rounded-lg hover:bg-opacity-20 transition-colors flex items-center justify-center gap-1 shadow-sm">
                    <span className="material-symbols-outlined text-sm">edit_note</span>
                    Log Incident
                </button>
                <button className="py-2.5 px-3 bg-white text-slate-600 font-bold text-[11px] rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors flex items-center justify-center gap-1 shadow-sm">
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    Complaints
                </button>
            </div>
        </div>
      </div>

      {/* Section 2: Active Incidents */}
      <div className="border-b border-surface-container">
        <button className="w-full flex items-center justify-between p-6 text-left group">
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">Active Incidents</span>
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">remove</span>
        </button>
        <div className="px-6 pb-6 space-y-3">
            <div className="p-3 bg-white border border-slate-100 rounded-xl flex gap-3 items-center group cursor-pointer hover:border-primary-container/30 transition-all shadow-sm">
                <div className="w-1.5 h-8 bg-error rounded-full"></div>
                <div className="flex-1">
                    <p className="text-[11px] font-bold text-[#0D1B2A]">Main Market Circle</p>
                    <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] text-slate-500">Unsafe Gathering</span>
                        <span className="text-[9px] font-bold text-slate-400">2m ago</span>
                    </div>
                </div>
            </div>
            <div className="p-3 bg-white border border-slate-100 rounded-xl flex gap-3 items-center group cursor-pointer hover:border-primary-container/30 transition-all shadow-sm">
                <div className="w-1.5 h-8 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                    <p className="text-[11px] font-bold text-[#0D1B2A]">Water Main Burst</p>
                    <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] text-slate-500">Utility Alert</span>
                        <span className="text-[9px] font-bold text-slate-400">14m ago</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Section 3: Congestion Hotspots */}
      <div className="border-b border-surface-container">
        <button className="w-full flex items-center justify-between p-6 text-left group">
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">Congestion Hotspots</span>
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">remove</span>
        </button>
        <div className="px-6 pb-6 space-y-4">
            <div className="space-y-2">
                <div className="flex justify-between text-[11px] mb-1">
                    <span className="font-bold text-[#0D1B2A]">Ward 12</span>
                    <span className="text-error font-black">85%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-error w-[85%] rounded-full"></div>
                </div>
            </div>
            <div className="space-y-2">
                <div className="flex justify-between text-[11px] mb-1">
                    <span className="font-bold text-[#0D1B2A]">Central Metro</span>
                    <span className="text-error font-black">72%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-error w-[72%] rounded-full"></div>
                </div>
            </div>
        </div>
      </div>

      {/* Section 4: Quick Report */}
      <div className="mt-auto">
        <button className="w-full flex items-center justify-between p-6 text-left group">
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">Quick Report</span>
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">add</span>
        </button>
        <div className="px-6 pb-8 space-y-4">
            <div className="space-y-3">
                <select className="w-full bg-surface-container-low border-none rounded-lg text-[11px] font-bold focus:ring-2 focus:ring-primary-container h-10 px-3 outline-none transition-shadow text-slate-700">
                    <option>Infrastructure Issue</option>
                    <option>Safety Incident</option>
                    <option>Traffic Blockage</option>
                </select>
                <textarea 
                    className="w-full bg-surface-container-low border-none rounded-lg text-xs p-3 min-h-[80px] focus:ring-2 focus:ring-primary-container placeholder:text-slate-400 outline-none transition-shadow resize-none" 
                    placeholder="Describe the situation..."
                ></textarea>
                <button className="w-full py-3 bg-primary-container text-white font-black uppercase tracking-widest text-[10px] rounded-lg shadow-lg shadow-primary-container/20 hover:opacity-90 transition-opacity">
                    Submit Report
                </button>
            </div>
        </div>
      </div>
    </aside>
  );
}
