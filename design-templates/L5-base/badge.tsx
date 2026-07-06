// Badge/Pill · L5 基础组件
// Token: {{radiusButton}} {{fontSans}}
// Variants: neutral / brand / success / warning / danger / info
// Types: filled (default) / outline / dot-only

"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "brand" | "success" | "warning" | "danger" | "info";
type BadgeType = "filled" | "outline" | "dot";

const variantStyles: Record<BadgeVariant, { filled: string; outline: string; dot: string }> = {
  neutral: { filled: "bg-bg-elevated text-text-secondary", outline: "border border-border text-text-secondary", dot: "text-text-secondary" },
  brand:   { filled: "bg-{{primaryColor}}/10 text-{{primaryColor}}", outline: "border border-{{primaryColor}}/30 text-{{primaryColor}}", dot: "text-{{primaryColor}}" },
  success: { filled: "bg-success/10 text-success", outline: "border border-success/30 text-success", dot: "text-success" },
  warning: { filled: "bg-warning/10 text-warning", outline: "border border-warning/30 text-warning", dot: "text-warning" },
  danger:  { filled: "bg-danger/10 text-danger", outline: "border border-danger/30 text-danger", dot: "text-danger" },
  info:    { filled: "bg-cyan-500/10 text-cyan-400", outline: "border border-cyan-500/30 text-cyan-400", dot: "text-cyan-400" },
};

interface BadgeProps {
  variant?: BadgeVariant;
  type?: BadgeType;
  size?: "sm" | "md";
  className?: string;
  children: ReactNode;
}

export function Badge({ variant = "neutral", type = "filled", size = "md", className, children }: BadgeProps) {
  if (type === "dot") {
    return (
      <span className={cn("inline-flex items-center gap-1.5 font-{{fontSans}}", variantStyles[variant].dot, size === "sm" ? "text-[10px]" : "text-[11px]", className)}>
        <span className={cn("inline-block rounded-full", size === "sm" ? "w-1 h-1" : "w-1.5 h-1.5", variantStyles[variant].filled.replace(/\/\d+/, "").replace("bg-", "bg-"))} />
        {children}
      </span>
    );
  }

  return (
    <span className={cn(
      "inline-flex items-center font-{{fontSans}} font-medium rounded-{{radiusButton}}",
      size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]",
      variantStyles[variant][type],
      className
    )}>
      {children}
    </span>
  );
}
