"use client";

import { Card } from "@/components/ui/Primitives";

const wards = [
  { id: "Ward 01 - Heritage Dist.", total: 32, resolved: 30, csat: "92%", status: "Optimal", color: "green" },
  { id: "Ward 04 - Commercial Hub", total: 58, resolved: 42, csat: "72%", status: "Escalated", color: "amber" },
  { id: "Ward 07 - Residential Prime", total: 84, resolved: 22, csat: "48%", status: "Critical", color: "red" },
  { id: "Ward 09 - Industrial Zone", total: 24, resolved: 21, csat: "88%", status: "Good", color: "green" },
  { id: "Ward 12 - New Township", total: 45, resolved: 38, csat: "84%", status: "Stable", color: "green" },
];

export function WardPerformanceTable() {
  return (
    <Card className="xl:col-span-7 overflow-hidden flex flex-col p-0">
      <div className="p-8 border-b border-surface-container bg-surface-container-low/30">
        <h3 className="text-base font-black text-[#0D1B2A] tracking-tight">Granular Ward Performance Metrics</h3>
      </div>
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low/50 border-b border-surface-container">
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">Ward Designation</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">Complaints</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">Resolved</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em]">CSAT</th>
              <th className="p-5 text-[10px] uppercase font-black text-slate-500 tracking-[0.15em] text-right">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm font-medium">
            {wards.map((w, i) => (
              <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low/20'} hover:bg-primary-fixed/20 cursor-pointer transition-colors border-b border-surface-container/50`}>
                <td className="p-5 font-black text-[#0D1B2A]">{w.id}</td>
                <td className="p-5">{w.total}</td>
                <td className="p-5">{w.resolved}</td>
                <td className={`p-5 font-black ${w.color === 'red' ? 'text-error' : w.color === 'amber' ? 'text-amber-600' : 'text-green-600'}`}>
                  {w.csat}
                </td>
                <td className="p-5 text-right">
                  <span className={`px-3.5 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${w.color === 'red' ? 'bg-error-container text-error' : w.color === 'amber' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                    {w.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-5 bg-surface-container-low/50 flex justify-center border-t border-surface-container">
        <button className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] flex items-center gap-1.5 hover:text-primary transition-all group">
          View Full Inventory of 24 Wards <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">keyboard_arrow_right</span>
        </button>
      </div>
    </Card>
  );
}
