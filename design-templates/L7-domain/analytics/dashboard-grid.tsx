// DashboardGrid · L7 业务组件 (Analytics)
// Bento 网格仪表盘布局
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}}

"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DashboardGridProps {
  children: ReactNode;
  cols?: 2 | 3 | 4;
  gap?: string;
  className?: string;
}

export function DashboardGrid({ children, cols = 3, gap = "gap-3", className }: DashboardGridProps) {
  const colsClass = cols === 2 ? "grid-cols-1 md:grid-cols-2" : cols === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-3";
  return <div className={cn("grid", colsClass, gap, "font-{{fontSans}}", className)}>{children}</div>;
}

interface DashboardCardProps {
  title: string;
  children: ReactNode;
  span?: 1 | 2 | 3;
  className?: string;
}

export function DashboardCard({ title, children, span = 1, className }: DashboardCardProps) {
  return (
    <div className={cn("rounded-{{radiusCard}} border border-border bg-{{bgCard}} p-4", span === 2 && "md:col-span-2", span === 3 && "md:col-span-3", className)}>
      <h3 className="text-[12px] font-medium text-text-tertiary mb-3">{title}</h3>
      {children}
    </div>
  );
}
