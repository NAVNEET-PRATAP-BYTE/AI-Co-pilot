"use client";

import { Card } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils/cn";

export function NewsAnalyticsSidebar() {
  return (
    <div className="flex-[0.35] space-y-10">
      {/* AI Brief Card */}
      <div className="bg-primary-fixed-dim bg-opacity-30 p-6 rounded-2xl shadow-sm border-t-8 border-primary-container">
        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-4 flex items-center">
          <span className="material-symbols-outlined mr-2" data-icon="electric_bolt" data-weight="fill">electric_bolt</span>
          Sovereign Morning Brief
        </h4>
        <div className="font-mono text-[11px] leading-relaxed text-slate-800 space-y-4">
          <div className="pb-3 border-b border-primary-container/20">
            <p className="font-bold mb-1">• INFRASTRUCTURE WATCH</p>
            <p>Delhi-Mumbai Expressway corridor seeing 4% increase in traffic volume post-toll adjustment.</p>
          </div>
          <div className="pb-3 border-b border-primary-container/20">
            <p className="font-bold mb-1">• AGRI-MARKET PULSE</p>
            <p>Wheat procurement prices stabilizing in Punjab markets as moisture levels normalize.</p>
          </div>
          <div>
            <p className="font-bold mb-1">• DIPLOMATIC FEED</p>
            <p>ASEAN-India trade summit scheduled for next Friday. Focus on maritime security.</p>
          </div>
        </div>
        <button className="mt-6 w-full py-2 bg-on-surface text-white text-[10px] font-bold rounded-md uppercase tracking-widest hover:opacity-90 transition-opacity">
          Listen to Audio Brief
        </button>
      </div>

      {/* Sentiment Distribution */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Sentiment Analysis</h4>
        <Card className="p-8">
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="w-full h-full rounded-full" style={{ background: 'conic-gradient(#16a34a 0% 42%, #e2e8f0 42% 72%, #ba1a1a 72% 100%)' }}></div>
            <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center flex-col">
              <span className="text-xl font-black text-on-surface">1.2k</span>
              <span className="text-[8px] font-bold text-slate-400 uppercase">Articles</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Positive</span>
              </div>
              <span className="text-xs font-black text-on-surface">42%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Neutral</span>
              </div>
              <span className="text-xs font-black text-on-surface">30%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-error"></div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Negative</span>
              </div>
              <span className="text-xs font-black text-on-surface">28%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Trending Topics */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Trending Topics</h4>
        <div className="space-y-3">
          {[
            { id: "01", name: "Digital India Bhashini", trend: "up" },
            { id: "02", name: "Semiconductor FAB", trend: "up" },
            { id: "03", name: "Agri-Export Policy", trend: "flat" },
          ].map((topic) => (
            <div key={topic.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center group cursor-pointer hover:bg-surface-container-low transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-black text-secondary">{topic.id}</span>
                <span className="text-sm font-bold text-on-surface">{topic.name}</span>
              </div>
              <span className={cn("material-symbols-outlined text-lg", topic.trend === "up" ? "text-green-500" : "text-amber-500")} data-icon={topic.trend === "up" ? "trending_up" : "trending_flat"}>
                {topic.trend === "up" ? "trending_up" : "trending_flat"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
