"use client";

import { Card } from "@/components/ui/Primitives";

const actions = [
  { label: "Ask AI", icon: "chat_bubble_outline", href: "/chat" },
  { label: "Draft Speech", icon: "edit_note", href: "/speech" },
  { label: "Upload Doc", icon: "upload_file", href: "/documents" },
  { label: "View Map", icon: "explore", href: "/map" },
];

export function QuickActionsBar() {
  return (
    <div className="bg-surface-container rounded-2xl p-6 h-full flex flex-col">
      <h4 className="text-xs font-black tracking-widest text-slate-500 uppercase mb-4">Command Center</h4>
      <div className="grid grid-cols-2 gap-3 flex-1">
        {actions.map((action) => (
          <button 
            key={action.label} 
            className="bg-white p-4 rounded-xl shadow-sm hover:bg-primary-container hover:text-white transition-all group flex flex-col items-center justify-center text-center"
          >
            <span className="material-symbols-outlined mb-2 group-hover:text-white text-primary-container" data-icon={action.icon}>{action.icon}</span>
            <p className="text-[10px] font-bold uppercase tracking-tight">{action.label}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
