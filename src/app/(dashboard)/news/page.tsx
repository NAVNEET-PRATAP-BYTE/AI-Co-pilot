"use client";

import { useEffect, useState } from "react";
import { AiNewsBreifing } from "@/components/news/AiNewsBreifing";
import { NewsFilters } from "@/components/news/NewsFilters";
import { NewsCard } from "@/components/news/NewsCard";
import { NewsAnalyticsSidebar } from "@/components/news/NewsAnalyticsSidebar";
import { Card } from "@/components/ui/Primitives";

interface NewsArticle {
  title: string;
  source: { name: string };
  publishedAt: string;
  description: string;
  urlToImage: string;
}

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getNews() {
      try {
        const res = await fetch("/api/news/fetch?country=us");
        const data = await res.json();
        setArticles(data.articles || []);
      } catch (error) {
        console.error("Failed to fetch news", error);
      } finally {
        setLoading(false);
      }
    }
    getNews();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header & Stats Row */}
      <div className="flex flex-col gap-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Intelligence Feed</h2>
            <p className="text-slate-500 text-sm font-medium mt-1">Real-time situational awareness across all administrative sectors.</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Last Updated</p>
            <p className="text-sm font-bold text-secondary uppercase">
              {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} • {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-5 gap-6">
          {[
            { label: "Total Articles", value: "1,247", trend: "+12%", type: "default" },
            { label: "Positive", value: "42%", type: "positive" },
            { label: "Negative", value: "28%", type: "negative" },
            { label: "Neutral", value: "30%", type: "neutral" },
            { label: "Trending Topics", value: "15", icon: "trending_up", type: "accent" },
          ].map((stat, i) => (
            <Card key={i} className={cn(
              "p-5 rounded-xl shadow-sm flex flex-col justify-between h-28",
              stat.type === 'accent' ? "bg-primary-fixed" : "bg-white",
              stat.type === 'positive' ? "border-b-4 border-green-500" : "",
              stat.type === 'negative' ? "border-b-4 border-error" : "",
              stat.type === 'neutral' ? "border-b-4 border-slate-300" : ""
            )}>
              <p className={cn("text-[10px] font-bold tracking-wider uppercase", stat.type === 'accent' ? "text-on-primary-fixed-variant" : "text-slate-400")}>
                {stat.label}
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className={cn("text-2xl font-black", stat.type === 'accent' ? "text-on-primary-fixed" : "text-on-surface")}>
                  {stat.value}
                </span>
                {stat.trend && <span className="text-[10px] font-bold text-primary">{stat.trend}</span>}
                {stat.icon && <span className="material-symbols-outlined text-on-primary-fixed-variant" data-icon={stat.icon}>{stat.icon}</span>}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <AiNewsBreifing />
      <NewsFilters />

      <div className="flex gap-12">
        {/* Main Feed */}
        <div className="flex-[0.65] space-y-8">
          {loading ? (
            <div className="grid grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-64 bg-surface-container-low animate-pulse rounded-2xl"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6">
              {articles.map((article, i) => (
                <NewsCard 
                  key={i}
                  title={article.title}
                  source={article.source.name}
                  time={new Date(article.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  description={article.description}
                  imageUrl={article.urlToImage}
                  priority={i % 4 === 0 ? "critical" : i % 3 === 0 ? "high" : "medium"}
                  sentiment={i % 5 === 0 ? "urgent" : i % 2 === 0 ? "positive" : "neutral"}
                />
              ))}
            </div>
          )}
        </div>

        {/* Analytics Sidebar */}
        <NewsAnalyticsSidebar />
      </div>
    </div>
  );
}

function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}
