"use client";

import { Card } from "@/components/ui/Primitives";

export function MeetingSummaryCard({ summary }: { summary?: string }) {
  return (
    <Card className="p-6 bg-primary-fixed bg-opacity-30 border-t-8 border-primary-container h-full">
      <h4 className="text-sm font-black text-on-surface uppercase tracking-wider mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary" data-icon="auto_awesome">auto_awesome</span>
        AI Meeting Synthesis
      </h4>
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-[10px] font-black text-primary uppercase tracking-widest">Executive Summary</p>
          <p className="text-xs font-medium text-on-surface leading-relaxed">
            {summary || "No active recording. Start a session to generate real-time AI synthesis and action item extraction."}
          </p>
        </div>
      </div>
    </Card>
  );
}
