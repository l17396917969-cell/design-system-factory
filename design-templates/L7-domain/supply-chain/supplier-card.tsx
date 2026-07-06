// SupplierCard · L7 业务组件 (Supply Chain)
// 供应商信息卡：风险等级+准时率+采购额+位置
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{fontMono}} {{hoverDuration}}

"use client";

import { TrendingUp, TrendingDown, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface SupplierCardProps {
  name: string;
  code: string;
  country: string;
  tier: 1 | 2 | 3;
  risk: "low" | "medium" | "high";
  onTimeRate: number;
  spend: number;
  onClick?: () => void;
  className?: string;
}

const riskConfig = {
  low: { color: "text-success", bg: "bg-success/10", label: "低风险" },
  medium: { color: "text-warning", bg: "bg-warning/10", label: "中风险" },
  high: { color: "text-danger", bg: "bg-danger/10", label: "高风险" },
};

export function SupplierCard({ name, code, country, tier, risk, onTimeRate, spend, onClick, className }: SupplierCardProps) {
  const rcfg = riskConfig[risk];
  const rateColor = onTimeRate >= 95 ? "text-success" : onTimeRate >= 90 ? "text-warning" : "text-danger";

  return (
    <div onClick={onClick} className={cn("rounded-{{radiusCard}} border border-border bg-{{bgCard}} p-4 hover:shadow-sm transition-shadow duration-{{hoverDuration}} cursor-pointer font-{{fontSans}}", className)}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="text-[14px] font-semibold text-text-primary">{name}</div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[11px] font-{{fontMono}} text-text-tertiary">{code}</span>
            <span className="text-[11px] text-text-tertiary">Tier {tier}</span>
          </div>
        </div>
        <span className={cn("px-2 py-0.5 rounded-{{radiusButton}} text-[10px] font-medium", rcfg.bg, rcfg.color)}>{rcfg.label}</span>
      </div>
      <div className="flex items-center justify-between text-[12px] mt-3 pt-3 border-t border-border/50">
        <div>
          <div className="text-text-tertiary">准时交付</div>
          <div className={cn("font-semibold font-{{fontMono}}", rateColor)}>{onTimeRate}%</div>
        </div>
        <div className="text-right">
          <div className="text-text-tertiary">月采购额</div>
          <div className="font-semibold font-{{fontMono}} text-text-primary">${(spend/1000000).toFixed(1)}M</div>
        </div>
        <div className="flex items-center gap-1 text-text-tertiary">
          <MapPin size={10} />{country}
        </div>
      </div>
    </div>
  );
}
