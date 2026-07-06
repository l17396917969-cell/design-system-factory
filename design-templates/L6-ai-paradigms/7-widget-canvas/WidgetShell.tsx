// WidgetShell · L6 范式7 核心组件
// 所有 Widget 的统一容器
// Token: {{primaryColor}} {{radiusCard}} {{bgCard}} {{fontSans}} {{hoverDuration}}

"use client";

import { ReactNode } from "react";
import { X, Copy, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type ShellAccent = "brand" | "warning" | "danger" | "success" | "purple" | "cyan";

const accentMap: Record<ShellAccent, { border: string; bg: string; icon: string }> = {
  brand:   { border: "border-{{primaryColor}}/15", bg: "from-{{primaryColor}}/[0.02]", icon: "text-{{primaryColor}}" },
  warning: { border: "border-warning/30", bg: "from-warning/[0.02]", icon: "text-warning" },
  danger:  { border: "border-danger/30", bg: "from-danger/[0.02]", icon: "text-danger" },
  success: { border: "border-success/30", bg: "from-success/[0.02]", icon: "text-success" },
  purple:  { border: "border-purple-500/20", bg: "from-purple-500/[0.02]", icon: "text-purple-500" },
  cyan:    { border: "border-cyan-500/20", bg: "from-cyan-500/[0.02]", icon: "text-cyan-500" },
};

interface WidgetShellProps {
  title: string; onDismiss: () => void; children: ReactNode;
  accent?: ShellAccent; widgetType?: string; badge?: string; pulse?: boolean;
}

export function WidgetShell({ title, onDismiss, children, accent = "brand", widgetType, badge, pulse }: WidgetShellProps) {
  const a = accentMap[accent];

  return (
    <div className={cn("relative rounded-{{radiusCard}} border bg-gradient-to-br to-transparent bg-{{bgCard}} overflow-hidden group transition-all duration-{{hoverDuration}} hover:shadow-sm", a.border, a.bg)}>
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50">
        <div className="flex items-center gap-1.5">
          {pulse && <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-{{primaryColor}}" /><span className="relative inline-flex rounded-full h-2 w-2 bg-{{primaryColor}}" /></span>}
          <Sparkles size={11} className={a.icon} />
          <h3 className="text-[12.5px] font-semibold text-text-primary font-{{fontSans}}">{title}</h3>
          {badge && <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full", a.border, a.bg, a.icon)}>{badge}</span>}
        </div>
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="text-text-tertiary hover:text-text-secondary p-1 rounded hover:bg-bg-hover"><Copy size={11} /></button>
          <button onClick={onDismiss} className="text-text-tertiary hover:text-text-secondary p-1 rounded hover:bg-bg-hover"><X size={12} /></button>
        </div>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}
