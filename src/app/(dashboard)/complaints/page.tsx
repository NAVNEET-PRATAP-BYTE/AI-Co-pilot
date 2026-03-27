"use client";

import { ComplaintFilterBar } from "@/components/complaints/ComplaintFilterBar";
import { ComplaintTable } from "@/components/complaints/ComplaintTable";
import { Card } from "@/components/ui/Primitives";

export default function ComplaintsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Citizen Grievances</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Track and manage complaints raised by the constituency.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-primary-container text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:opacity-90 transition-opacity flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            Log Complaint
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Open", val: "49", color: "text-blue-600", border: "border-blue-200" },
          { label: "In Progress", val: "128", color: "text-amber-600", border: "border-amber-200" },
          { label: "Resolved (30d)", val: "198", color: "text-green-600", border: "border-green-200" },
          { label: "Escalated", val: "12", color: "text-error", border: "border-error-container" },
        ].map((stat, i) => (
          <Card key={i} className={`p-6 border-t-4 ${stat.border}`}>
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1">{stat.label}</p>
            <h3 className={`text-4xl font-black ${stat.color}`}>{stat.val}</h3>
          </Card>
        ))}
      </div>

      <div className="space-y-6">
        <ComplaintFilterBar />
        <ComplaintTable />
      </div>
    </div>
  );
}
