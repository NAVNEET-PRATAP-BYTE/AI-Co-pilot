"use client";

import { Card, Button } from "@/components/ui/Primitives";

export function AiNewsBreifing() {
  return (
    <div className="bg-primary-container/10 border-2 border-primary-container p-8 rounded-3xl mb-10 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="w-16 h-16 rounded-2xl bg-primary-container flex items-center justify-center shadow-lg shadow-primary-container/20">
          <span className="material-symbols-outlined text-white text-3xl" data-icon="auto_awesome">auto_awesome</span>
        </div>
        <div>
          <h2 className="text-xl font-black text-on-surface mb-1">Morning News Intelligence Synthesis</h2>
          <p className="text-slate-600 font-medium max-w-2xl">
            Today&apos;s briefing identifies <span className="text-error font-bold">2 high-impact local stories</span> regarding infrastructure and safety. 
            Overall sentiment is neutral with a focus on administrative updates.
          </p>
        </div>
      </div>
      <Button variant="primary" className="bg-primary-container text-white">
        Listen to Briefing
        <span className="material-symbols-outlined text-lg" data-icon="headphones">headphones</span>
      </Button>
    </div>
  );
}
