"use client";

import { Card } from "@/components/ui/Primitives";

export function BudgetUtilizationBar() {
  return (
    <Card className="p-8">
      <h3 className="text-sm font-bold text-on-surface mb-8">Budget Utilization by Department</h3>
      <div className="space-y-7 h-[300px] flex flex-col justify-center">
        <div className="space-y-2.5">
          <div className="flex justify-between text-[11px] font-bold uppercase tracking-tight"><span>Infrastructure & Works</span><span className="text-slate-500 font-black">₹45L / ₹60L</span></div>
          <div className="h-3.5 w-full bg-surface-container-low rounded-full overflow-hidden">
            <div className="bg-secondary h-full w-[75%] rounded-full shadow-inner"></div>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="flex justify-between text-[11px] font-bold uppercase tracking-tight"><span>Water Resources Mgmt</span><span className="text-slate-500 font-black">₹32L / ₹40L</span></div>
          <div className="h-3.5 w-full bg-surface-container-low rounded-full overflow-hidden">
            <div className="bg-secondary h-full w-[80%] rounded-full shadow-inner"></div>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="flex justify-between text-[11px] font-bold uppercase tracking-tight"><span>Public Health Services</span><span className="text-slate-500 font-black">₹18L / ₹50L</span></div>
          <div className="h-3.5 w-full bg-surface-container-low rounded-full overflow-hidden">
            <div className="bg-secondary h-full w-[36%] rounded-full shadow-inner"></div>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="flex justify-between text-[11px] font-bold uppercase tracking-tight"><span>Sanitation & Waste</span><span className="text-slate-500 font-black">₹28L / ₹30L</span></div>
          <div className="h-3.5 w-full bg-surface-container-low rounded-full overflow-hidden">
            <div className="bg-primary-container h-full w-[93%] rounded-full shadow-inner"></div>
          </div>
        </div>
      </div>
    </Card>
  );
}
