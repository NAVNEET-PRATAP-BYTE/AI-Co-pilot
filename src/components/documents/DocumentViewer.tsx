"use client";

import { Card } from "@/components/ui/Primitives";

export function DocumentViewer() {
  return (
    <section className="w-[62%] flex flex-col gap-6">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-surface-container flex-1 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex gap-5">
            <div className="w-16 h-16 rounded-2xl bg-primary-fixed flex items-center justify-center shadow-lg shadow-primary-container/10">
              <span className="material-symbols-outlined text-4xl text-primary" data-icon="article">article</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-on-surface tracking-tight">State_Security_Audit_2024.pdf</h3>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
                  <span className="material-symbols-outlined text-sm" data-icon="calendar_today">calendar_today</span>
                  Oct 24, 2024
                </div>
                <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
                  <span className="material-symbols-outlined text-sm" data-icon="person">person</span>
                  Admin: Rajiv Sharma
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {["download", "share", "archive", "delete"].map((icon) => (
              <button 
                key={icon} 
                className={`p-2.5 rounded-xl bg-surface-container-low transition-colors hover:bg-surface-container ${icon === 'delete' ? 'text-error hover:bg-red-50' : 'text-slate-600'}`}
              >
                <span className="material-symbols-outlined text-xl" data-icon={icon}>{icon}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Tabs */}
        <div className="flex border-b border-surface-container mb-8">
          {["Summary", "Key Highlights", "Action Items", "Raw Text"].map((tab, i) => (
            <button key={tab} className={`px-6 py-3 text-sm font-bold transition-all ${i === 0 ? 'text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-on-surface'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content: Summary */}
        <div className="space-y-8 flex-1 overflow-y-auto pr-2 no-scrollbar">
          <div className="font-mono p-6 bg-surface-container-low rounded-xl text-slate-600 text-sm leading-relaxed border-l-4 border-primary-container">
            This document provides a comprehensive security audit of state-level digital infrastructure. Preliminary analysis identifies critical vulnerabilities in the North-East data redundant systems and suggests immediate patches for the legislative portal. Threat actors are identified with 88% confidence level as non-state ideological groups.
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-secondary">Entities & Metadata</h5>
              <div className="space-y-3">
                {[
                  { label: "Key People", value: "Min. Amit V., DGP Singh" },
                  { label: "Primary Locations", value: "Delhi, Guwahati, Srinagar" },
                  { label: "Budget Impact", value: "₹420.50 Crores" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-white border border-surface-container rounded-lg shadow-sm">
                    <span className="text-xs font-medium text-slate-400">{item.label}</span>
                    <span className="text-xs font-bold text-on-surface">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-secondary">Contextual Analysis</h5>
              <div className="space-y-3">
                {[
                  { label: "Urgency", value: "High", badge: true },
                  { label: "Document Type", value: "Security Audit" },
                  { label: "Review Status", value: "Pending Signature" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-white border border-surface-container rounded-lg shadow-sm">
                    <span className="text-xs font-medium text-slate-400">{item.label}</span>
                    {item.badge ? (
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-700 font-bold text-[10px] uppercase">{item.value}</span>
                    ) : (
                      <span className="text-xs font-bold text-on-surface">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ask Input Bar */}
        <div className="mt-8 pt-6 border-t border-surface-container">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary" data-icon="psychology">psychology</span>
            <input 
              className="w-full pl-12 pr-12 py-4 bg-surface-container-low border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-container outline-none transition-all shadow-inner" 
              placeholder="Ask a question about this document..." 
              type="text"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-primary-container hover:text-primary transition-colors">
              <span className="material-symbols-outlined" data-icon="send">send</span>
            </button>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 px-4 italic text-center uppercase tracking-tighter">AI Insights are generated based on document context</p>
        </div>
      </div>
    </section>
  );
}
