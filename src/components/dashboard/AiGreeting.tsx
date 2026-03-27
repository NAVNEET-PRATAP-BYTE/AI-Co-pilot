"use client";

import { Card, Button } from "@/components/ui/Primitives";

export function AiGreeting({ name = "Navneet", alertsCount = 3, pendingComplaints = 24 }) {
  return (
    <section className="bg-white rounded-2xl p-8 shadow-sm flex items-center justify-between border-l-8 border-primary-container mb-10">
      <div className="flex items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-primary-container/10 flex items-center justify-center">
          <span className="material-symbols-outlined text-primary-container text-3xl" data-icon="smart_toy" data-weight="fill">smart_toy</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-on-surface">Good morning, {name}.</h3>
          <p className="text-slate-500 font-medium">
            You have <span className="text-error font-bold">{alertsCount} critical alerts</span>, {pendingComplaints} pending complaints, and a constituency visit scheduled for tomorrow.
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <Button variant="primary">
          <span className="material-symbols-outlined text-lg" data-icon="warning">warning</span>
          View Alerts
        </Button>
        <Button variant="secondary">
          <span className="material-symbols-outlined text-lg" data-icon="summarize">summarize</span>
          Daily Brief
        </Button>
      </div>
    </section>
  );
}
