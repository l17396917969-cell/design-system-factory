// Progress · L5 基础组件
// Variants: linear / circular
// Colors: brand / success / warning / danger
// Token: {{primaryColor}} {{hoverDuration}}

"use client";

import { cn } from "@/lib/utils";

type ProgressVariant = "linear" | "circular";
type ProgressColor = "brand" | "success" | "warning" | "danger";

const colorMap: Record<ProgressColor, string> = {
  brand: "bg-{{primaryColor}}",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

interface ProgressProps {
  variant?: ProgressVariant;
  value: number;      // 0-100
  max?: number;        // default 100
  size?: "sm" | "md" | "lg";
  color?: ProgressColor;
  showLabel?: boolean;
  indeterminate?: boolean;
  className?: string;
}

export function Progress({ variant = "linear", value, max = 100, size = "md", color = "brand", showLabel, indeterminate, className }: ProgressProps) {
  const pct = indeterminate ? 100 : Math.min(100, Math.max(0, (value / max) * 100));
  const sizeStyles = { sm: "h-1", md: "h-2", lg: "h-3" };
  const circleSizes = { sm: 32, md: 48, lg: 64 };
  const strokeWidths = { sm: 3, md: 4, lg: 5 };

  if (variant === "circular") {
    const r = (circleSizes[size] - strokeWidths[size]) / 2;
    const circ = 2 * Math.PI * r;
    const offset = indeterminate ? circ * 0.25 : circ - (pct / 100) * circ;
    return (
      <div className={cn("relative inline-flex items-center justify-center", className)}>
        <svg width={circleSizes[size]} height={circleSizes[size]} viewBox={`0 0 ${circleSizes[size]} ${circleSizes[size]}`}
          className={indeterminate ? "animate-spin-slow" : "-rotate-90"}>
          <circle cx={circleSizes[size] / 2} cy={circleSizes[size] / 2} r={r} fill="none" stroke="currentColor"
            className="text-bg-elevated" strokeWidth={strokeWidths[size]} />
          <circle cx={circleSizes[size] / 2} cy={circleSizes[size] / 2} r={r} fill="none"
            stroke="currentColor" className={colorMap[color].replace("bg-", "text-")}
            strokeWidth={strokeWidths[size]} strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }} />
        </svg>
        {showLabel && (
          <span className="absolute text-[11px] font-semibold tabular-nums text-text-primary">{indeterminate ? "?" : `${Math.round(pct)}%`}</span>
        )}
      </div>
    );
  }

  // linear
  return (
    <div className={cn("w-full", className)}>
      <div className={cn("w-full rounded-full bg-bg-elevated overflow-hidden", sizeStyles[size])}>
        <div
          className={cn("h-full rounded-full transition-all duration-500 ease-out", colorMap[color], indeterminate && "animate-shimmer w-1/2")}
          style={indeterminate ? undefined : { width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1 text-[11px] text-text-tertiary tabular-nums">
          <span>{indeterminate ? "处理中…" : `${Math.round(pct)}%`}</span>
          {!indeterminate && <span>{value}/{max}</span>}
        </div>
      )}
    </div>
  );
}
