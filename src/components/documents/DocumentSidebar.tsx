"use client";

import { Card } from "@/components/ui/Primitives";

const docs = [
  { name: "State_Security_Audit_2024.pdf", time: "2h ago", status: "Processed", type: "red", icon: "description" },
  { name: "Infrastructure_Project_Alpha.docx", time: "Yesterday", status: "Processing", type: "blue", icon: "analytics" },
  { name: "RTI_Response_Water_Dept.pdf", time: "3 days ago", status: "Processed", type: "slate", icon: "contract" },
];

export function DocumentSidebar() {
  return (
    <aside className="w-[38%] flex flex-col gap-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-surface-container">
        <div className="relative mb-6">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" data-icon="search">search</span>
          <input 
            className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-container outline-none transition-all" 
            placeholder="Search archives..." 
            type="text"
          />
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {["All", "Policy", "Report", "RTI", "Briefs"].map((tag, i) => (
            <button 
              key={tag} 
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${i === 0 ? 'bg-primary-container text-white shadow-md' : 'bg-surface-container-low text-slate-500 hover:bg-surface-container'}`}
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="space-y-1">
          {docs.map((doc, i) => (
            <div 
              key={i} 
              className={`flex items-center gap-4 p-4 rounded-xl hover:bg-surface-container/50 cursor-pointer transition-all border-l-4 ${i === 0 ? 'border-primary-container bg-surface-container-low/30' : 'border-transparent'}`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${doc.type === 'red' ? 'bg-red-50 text-red-600' : doc.type === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
                <span className="material-symbols-outlined" data-icon={doc.icon}>{doc.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-on-surface truncate">{doc.name}</h4>
                <p className="text-[11px] text-slate-400 uppercase tracking-wide mt-1">{doc.time}</p>
              </div>
              <div className="text-right">
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${doc.status === 'Processed' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'}`}>
                  {doc.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
