"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Primitives";

export interface KanbanItem {
  id: string;
  title: string;
  source: string;
  time: string;
  category: string;
  sentiment: string;
}

const categories = [
  { label: "CRITICAL", count: 2, color: "border-error text-error", bg: "bg-error/10" },
  { label: "HIGH", count: 4, color: "border-amber-500 text-amber-600", bg: "bg-amber-100" },
  { label: "MEDIUM", count: 7, color: "border-blue-500 text-blue-600", bg: "bg-blue-100" },
  { label: "LOW", count: 3, color: "border-emerald-500 text-emerald-600", bg: "bg-emerald-100" },
];

export function NewsKanban() {
  const [items, setItems] = useState([
    { id: "1", title: "Massive flooding reported in Gomti Sector 4 after cloudburst.", source: "ANI News", time: "12m ago", category: "CRITICAL", sentiment: "Negative" },
    { id: "2", title: "Metro extension phase 3 faces bureaucratic delay in land clearance.", source: "ET Times", time: "45m ago", category: "HIGH", sentiment: "Neutral" },
    { id: "3", title: "Local hospital requests urgent medical resupply for pediatric ward.", source: "Health Dept", time: "1h ago", category: "MEDIUM", sentiment: "Negative" },
  ]);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    setTimeout(() => {
      (e.target as HTMLElement).style.opacity = '0.5';
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = '1';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newCategory: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    
    setItems((prev: KanbanItem[]) => prev.map((item: KanbanItem) => {
      if (item.id === id) {
        return { ...item, category: newCategory };
      }
      return item;
    }));
  };

  return (
    <div className="col-span-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-extrabold text-[#0D1B2A] flex items-center gap-2">
          <span className="material-symbols-outlined text-primary-container" data-icon="newspaper">newspaper</span>
          News Priority Kanban
        </h4>
        <div className="flex gap-2">
          <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors"><span className="material-symbols-outlined text-slate-500" data-icon="filter_list">filter_list</span></button>
          <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors"><span className="material-symbols-outlined text-slate-500" data-icon="refresh">refresh</span></button>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 overflow-x-auto pb-4 no-scrollbar">
        {categories.map((cat) => {
          const catItems = items.filter(item => item.category === cat.label);
          return (
            <div 
              key={cat.label} 
              className="flex flex-col gap-4 min-w-[180px] bg-slate-50/50 p-2 rounded-2xl min-h-[500px]"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, cat.label)}
            >
              <div className={`flex items-center justify-between bg-white px-4 py-2 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border-t-4 ${cat.color.split(' ')[0]}`}>
                <span className={`text-[10px] font-black tracking-widest ${cat.color.split(' ')[1]}`}>{cat.label}</span>
                <span className={`${cat.bg} ${cat.color.split(' ')[1]} px-2 py-0.5 rounded-full text-[10px] font-bold`}>{catItems.length}</span>
              </div>
              
              <div className="flex flex-col gap-3">
                {catItems.map((item: KanbanItem) => (
                  <Card 
                    key={item.id} 
                    className="p-4 rounded-xl shadow-sm hover:shadow-md transition-all border border-slate-200 hover:border-primary/50 cursor-grab active:cursor-grabbing bg-white group"
                    draggable
                    onDragStart={(e) => handleDragStart(e, item.id)}
                    onDragEnd={handleDragEnd}
                  >
                    <div className="flex justify-between items-start mb-3 pointer-events-none">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                        item.category === 'CRITICAL' ? 'bg-error text-white' : 
                        item.category === 'HIGH' ? 'bg-amber-500 text-white' : 
                        item.category === 'MEDIUM' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {item.category === 'CRITICAL' ? 'Breaking' : item.category === 'HIGH' ? 'Urgent' : item.category === 'MEDIUM' ? 'Update' : 'Notice'}
                      </span>
                      <span className={`${item.category === 'CRITICAL' ? 'text-error' : item.category === 'HIGH' ? 'text-amber-500' : item.category === 'MEDIUM' ? 'text-blue-500' : 'text-emerald-500'} material-symbols-outlined text-sm`} data-icon={item.category === 'LOW' ? "trending_flat" : "trending_up"}>
                        {item.category === 'LOW' ? "trending_flat" : "trending_up"}
                      </span>
                    </div>
                    <h5 className="text-xs font-bold leading-tight mb-2 group-hover:text-primary transition-colors pointer-events-none">{item.title}</h5>
                    <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400 mb-3 pointer-events-none">
                      <span className="font-bold text-slate-600">{item.source}</span>
                      <span>•</span>
                      <span className="font-mono">{item.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 pointer-events-none">
                        <div className={`w-2 h-2 rounded-full ${item.sentiment === 'Negative' ? 'bg-error' : item.sentiment === 'Positive' ? 'bg-emerald-500' : 'bg-amber-400'}`}></div>
                        <span className="text-[9px] font-bold text-slate-500 uppercase">{item.sentiment}</span>
                      </div>
                      <button className="text-[10px] font-bold text-secondary flex items-center gap-1 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[12px]">summarize</span>
                      </button>
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        )})}
      </div>
    </div>
  );
}
