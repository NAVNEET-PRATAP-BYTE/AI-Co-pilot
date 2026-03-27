"use client";

import { Card, Button } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils/cn";

export interface NewsCardProps {
  title: string;
  source: string;
  time: string;
  description?: string;
  imageUrl?: string;
  priority?: "critical" | "high" | "medium" | "low";
  sentiment?: "positive" | "negative" | "neutral" | "urgent";
  onAnalyze?: () => void;
}

export function NewsCard({
  title,
  source,
  time,
  description,
  imageUrl,
  priority = "low",
  sentiment = "neutral",
  onAnalyze
}: NewsCardProps) {
  const priorityColors = {
    critical: "bg-error text-white",
    high: "bg-amber-500 text-white",
    medium: "bg-secondary text-white",
    low: "bg-slate-200 text-slate-700",
  };

  const sentimentColors = {
    positive: "bg-green-500",
    negative: "bg-error",
    neutral: "bg-slate-300",
    urgent: "bg-orange-500",
  };

  return (
    <Card className="hover:shadow-md transition-all group overflow-hidden p-0 flex flex-col h-full">
      {imageUrl && (
        <div className="h-40 w-full overflow-hidden relative">
          <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className={cn("text-[9px] font-black px-2 py-0.5 rounded uppercase", priorityColors[priority])}>
              {priority}
            </span>
          </div>
        </div>
      )}
      <div className="p-5 flex-1 flex flex-col">
        {!imageUrl && (
          <div className="flex justify-between items-start mb-3">
            <span className={cn("text-[8px] font-black px-2 py-0.5 rounded uppercase", priorityColors[priority])}>
              {priority}
            </span>
            <div className="flex items-center gap-1">
              <div className={cn("w-2 h-2 rounded-full", sentimentColors[sentiment])}></div>
              <span className="text-[8px] font-bold text-slate-400 uppercase">{sentiment}</span>
            </div>
          </div>
        )}
        <h4 className="text-sm font-bold leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h4>
        <p className="text-xs text-slate-500 line-clamp-2 mb-4">
          {description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <div className="text-[10px] font-bold text-slate-400">
            <span className="text-on-surface">{source}</span> • {time}
          </div>
          <button 
            onClick={onAnalyze}
            className="text-[10px] font-bold text-secondary hover:underline flex items-center gap-1"
          >
            Full Analysis
            <span className="material-symbols-outlined text-xs" data-icon="chevron_right">chevron_right</span>
          </button>
        </div>
      </div>
    </Card>
  );
}
