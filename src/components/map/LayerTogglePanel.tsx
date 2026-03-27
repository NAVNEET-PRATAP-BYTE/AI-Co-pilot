"use client";

export function LayerTogglePanel() {
  return (
    <div className="absolute bottom-10 left-10 z-30 w-[240px]">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="p-5 border-b border-surface-container flex items-center justify-between">
            <span className="text-sm font-bold text-[#0D1B2A]">Map Layers</span>
            <span className="material-symbols-outlined text-slate-400 text-sm cursor-pointer hover:text-slate-600">remove</span>
        </div>
        <div className="p-5 space-y-4">
            <label className="flex items-center gap-3 cursor-pointer group">
                <input defaultChecked className="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
                <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
                <span className="text-xs font-medium text-slate-600 group-hover:text-on-surface">Traffic Flow</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
                <input defaultChecked className="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
                <span className="w-2 h-2 rounded-full bg-[#FF8C00]"></span>
                <span className="text-xs font-medium text-slate-600 group-hover:text-on-surface">Crowd Density</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
                <input defaultChecked className="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox"/>
                <span className="w-2 h-2 rounded-full bg-[#DC2626]"></span>
                <span className="text-xs font-medium text-slate-600 group-hover:text-on-surface">Incidents</span>
            </label>

            <div className="pt-4 border-t border-surface-container">
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-3">TIME FILTER</p>
                <div className="flex p-1 bg-surface-container-low rounded-xl">
                    <button className="flex-1 py-1.5 px-2 bg-white rounded-lg shadow-sm text-[10px] font-bold text-primary flex items-center justify-center gap-1.5 transition-all">
                        <span className="w-1.5 h-1.5 bg-[#16A34A] rounded-full animate-pulse"></span>
                        Live
                    </button>
                    <button className="flex-1 py-1.5 px-2 text-[10px] font-bold text-slate-500 hover:text-on-surface transition-colors">24 Hours</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
