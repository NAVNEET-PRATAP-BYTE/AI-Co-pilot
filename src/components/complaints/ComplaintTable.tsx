"use client";

import { Card } from "@/components/ui/Primitives";
import { ComplaintStatusBadge } from "./ComplaintStatusBadge";

const mockComplaints = [
  { id: "CMP-2025-0891", citizen: "Rajesh Kumar", category: "Water Supply", location: "Ward 12, Sector 4", date: "Oct 24, 2024", status: "Escalated" },
  { id: "CMP-2025-0892", citizen: "Sneha Patel", category: "Roads", location: "Ward 07, Main Rd", date: "Oct 23, 2024", status: "Open" },
  { id: "CMP-2025-0893", citizen: "Anil Sharma", category: "Sanitation", location: "Ward 04, Market", date: "Oct 20, 2024", status: "In Progress" },
  { id: "CMP-2025-0894", citizen: "Priya Singh", category: "Public Safety", location: "Ward 01, Heritage", date: "Oct 18, 2024", status: "Resolved" },
  { id: "CMP-2025-0895", citizen: "Vikram Reddy", category: "Power", location: "Ward 09, Ind. Area", date: "Oct 15, 2024", status: "Resolved" },
];

export function ComplaintTable() {
  return (
    <Card className="overflow-hidden p-0 border border-surface-container">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low/50 border-b border-surface-container">
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">Complaint ID</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">Citizen Name</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">Category</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">Location</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">Date Logged</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em] text-right">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm font-medium">
            {mockComplaints.map((cmp, i) => (
              <tr key={cmp.id} className={`${i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low/30'} hover:bg-primary-fixed/10 cursor-pointer transition-colors border-b border-surface-container/50 group`}>
                <td className="p-5 font-mono text-primary font-bold group-hover:underline">{cmp.id}</td>
                <td className="p-5 font-bold text-[#0D1B2A]">{cmp.citizen}</td>
                <td className="p-5 text-slate-600">{cmp.category}</td>
                <td className="p-5 text-slate-600 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-slate-400">location_on</span>
                  {cmp.location}
                </td>
                <td className="p-5 text-slate-500">{cmp.date}</td>
                <td className="p-5 text-right">
                  <ComplaintStatusBadge status={cmp.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-5 bg-white flex justify-between items-center border-t border-surface-container">
        <span className="text-[11px] font-bold text-slate-500">Showing 1-5 of 247 complaints</span>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-500 hover:bg-slate-50 transition-colors">Previous</button>
          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-500 hover:bg-slate-50 transition-colors">Next</button>
        </div>
      </div>
    </Card>
  );
}
