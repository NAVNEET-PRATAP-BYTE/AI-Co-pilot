"use client";

import { AnalyticsStats } from "@/components/analytics/AnalyticsStats";
import { ResolutionGauge } from "@/components/analytics/ResolutionGauge";
import { SatisfactionGauge } from "@/components/analytics/SatisfactionGauge";
import { IssueCategoriesPie } from "@/components/analytics/IssueCategoriesPie";
import { ComplaintTrendsChart } from "@/components/analytics/ComplaintTrendsChart";
import { BudgetUtilizationBar } from "@/components/analytics/BudgetUtilizationBar";
import { AiPredictionsCard } from "@/components/analytics/AiPredictionsCard";
import { WardPerformanceTable } from "@/components/analytics/WardPerformanceTable";

export default function AnalyticsPage() {
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Constituency Analytics</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Data-driven performance insights and predictive intelligence.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-md shadow-sm border border-slate-200">
            <span className="material-symbols-outlined text-sm text-slate-500">calendar_today</span>
            <span className="text-sm font-semibold text-on-surface">Mar 2025</span>
            <span className="material-symbols-outlined text-sm text-slate-500">expand_more</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-md shadow-sm border border-slate-200">
            <span className="text-sm font-semibold text-on-surface">All Wards</span>
            <span className="material-symbols-outlined text-sm text-slate-500">expand_more</span>
          </div>
          <button className="bg-primary-container text-white px-6 py-2 rounded-md font-bold shadow-md hover:scale-[0.98] transition-transform flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">ios_share</span>
            Export Report
          </button>
        </div>
      </div>

      <AnalyticsStats />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ResolutionGauge />
        <SatisfactionGauge />
        <IssueCategoriesPie />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ComplaintTrendsChart />
        <BudgetUtilizationBar />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <AiPredictionsCard />
        <WardPerformanceTable />
      </div>
    </div>
  );
}
