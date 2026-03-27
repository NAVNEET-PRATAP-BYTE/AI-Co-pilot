"use client";

const tabs = ["All News", "Critical", "My Constituency", "Bookmarked"];
const topics = ["Infrastructure", "Water Security", "Digital India", "Safety"];

export function NewsFilters() {
  return (
    <div className="bg-white p-2 rounded-xl shadow-sm flex items-center justify-between mb-8">
      <div className="flex items-center bg-surface-container-low rounded-lg p-1">
        {tabs.map((tab, i) => (
          <button 
            key={tab} 
            className={`px-6 py-2 font-bold text-sm rounded-md transition-all ${i === 0 ? 'bg-white text-on-surface shadow-sm' : 'text-slate-400 hover:text-on-surface'}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="flex items-center space-x-4 pr-4">
        <div className="h-6 w-px bg-slate-200"></div>
        <div className="flex items-center space-x-2 overflow-x-auto max-w-md no-scrollbar">
          {topics.map((topic) => (
            <span 
              key={topic} 
              className="px-3 py-1 bg-surface-container-high text-slate-500 text-[10px] font-bold rounded-full uppercase cursor-pointer hover:bg-secondary-container hover:text-white transition-all whitespace-nowrap"
            >
              {topic}
            </span>
          ))}
        </div>
        <button className="p-2 bg-surface-container-high rounded-lg text-on-surface hover:bg-surface-container transition-colors">
          <span className="material-symbols-outlined text-lg" data-icon="tune">tune</span>
        </button>
      </div>
    </div>
  );
}
