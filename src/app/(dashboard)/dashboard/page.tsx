"use client";

import { AiGreeting } from "@/components/dashboard/AiGreeting";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { NewsKanban } from "@/components/dashboard/NewsKanban";
import { LiveAlertsPanel } from "@/components/dashboard/LiveAlertsPanel";
import { QuickActionsBar } from "@/components/dashboard/QuickActionsBar";
import { ConstituencyMiniMap } from "@/components/dashboard/ConstituencyMiniMap";
import { GrievanceDistribution } from "@/components/dashboard/GrievanceDistribution";
import { TodaySchedule } from "@/components/dashboard/TodaySchedule";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <AiGreeting />
      <StatsGrid />
      
      <div className="grid grid-cols-12 gap-8 items-start">
        <NewsKanban />
        <div className="col-span-4 space-y-8">
          <LiveAlertsPanel />
          <QuickActionsBar />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        <ConstituencyMiniMap />
        <GrievanceDistribution />
        <TodaySchedule />
      </div>
    </div>
  );
}
