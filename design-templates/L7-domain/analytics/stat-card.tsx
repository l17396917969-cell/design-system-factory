// StatCard · L7 领域组件 (数据分析)
// KPI 指标卡片 + 趋势 sparkline + delta
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{fontMono}} {{hoverDuration}}

"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string; value: string; unit?: string; delta?: number;
  spark?: number[]; status?: "healthy" | "warning" | "critical";
  onClick?: () => void; className?: string;
}

export function StatCard({ label, value, unit, delta, spark, status = "healthy", onClick, className }: StatCardProps) {
  const TrendIcon = delta === undefined || delta === 0 ? Minus : delta > 0 ? TrendingUp : TrendingDown;
  const trendColor = status === "critical" ? "text-danger" : status === "warning" ? "text-warning" : delta && delta > 0 ? "text-success" : "text-text-tertiary";
  const sparkColor = status === "critical" ? "#DC2626" : status === "warning" ? "#D97706" : "#10B981";

  return (
    <div onClick={onClick} className={cn("rounded-{{radiusCard}} border border-border bg-{{bgCard}} p-5 hover:shadow-sm transition-shadow duration-{{hoverDuration}}", onClick && "cursor-pointer", className)}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[12px] text-text-tertiary font-{{fontSans}} uppercase tracking-wide">{label}</span>
        <span className={cn("w-2 h-2 rounded-full", status === "critical" ? "bg-danger" : status === "warning" ? "bg-warning" : "bg-success")} />
      </div>
      <div className="flex items-baseline gap-1.5 mb-2">
        <span className="text-[28px] font-semibold tnum tracking-tight text-text-primary font-{{fontMono}}">{value}</span>
        {unit && <span className="text-[12px] text-text-tertiary">{unit}</span>}
      </div>
      <div className="flex items-center justify-between">
        {delta !== undefined && <div className={cn("flex items-center gap-1 text-[12px] font-medium", trendColor)}><TrendIcon size={12} />{delta > 0 ? "+" : ""}{delta}%</div>}
        {spark && spark.length > 1 && (
          <svg width="80" height="24" className="overflow-visible">
            <polyline points={spark.map((v, i) => `${(i / (spark.length - 1)) * 80},${24 - (v / Math.max(...spark)) * 20}`).join(" ")} fill="none" stroke={sparkColor} strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="80" cy={24 - (spark[spark.length - 1] / Math.max(...spark)) * 20} r="2" fill={sparkColor} />
          </svg>
        )}
      </div>
    </div>
  );
}
