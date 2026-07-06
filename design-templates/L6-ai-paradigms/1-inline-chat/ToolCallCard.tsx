// ToolCallCard · L6 范式1 核心组件
// 工具调用状态机: pending → running → success/error
// Token: {{primaryColor}} {{radiusCard}} {{fontMono}}

"use client";

import { useState } from "react";
import { Check, Loader2, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type ToolStatus = "pending" | "running" | "success" | "error";

interface ToolCallCardProps {
  tool: string;
  status: ToolStatus;
  duration?: number;
  input?: any;
  output?: any;
  errorMessage?: string;
  onRetry?: () => void;
}

const statusConfig: Record<ToolStatus, { icon: any; color: string; bg: string; label: string }> = {
  pending: { icon: null, color: "text-text-tertiary", bg: "bg-text-tertiary", label: "等待中" },
  running: { icon: Loader2, color: "text-{{primaryColor}}", bg: "bg-{{primaryColor}}", label: "执行中" },
  success: { icon: Check, color: "text-success", bg: "bg-success", label: "完成" },
  error: { icon: X, color: "text-danger", bg: "bg-danger", label: "失败" },
};

export function ToolCallCard({ tool, status, duration, input, output, errorMessage, onRetry }: ToolCallCardProps) {
  const [open, setOpen] = useState(false);
  const cfg = statusConfig[status];
  const Icon = cfg.icon;

  return (
    <div className="rounded-{{radiusCard}} border border-border bg-{{bgCard}} overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-2 px-3 py-2 hover:bg-bg-hover/30 transition-colors text-left">
        <div className={cn("w-5 h-5 rounded flex items-center justify-center shrink-0", status === "running" ? "bg-{{primaryColor}}/10" : status === "error" ? "bg-danger/10" : "bg-bg-elevated")}>
          {status === "pending" ? <span className={cn("w-2 h-2 rounded-full", cfg.bg)} /> :
           status === "running" ? <Loader2 size={11} className={cn("animate-spin", cfg.color)} /> :
           <Icon size={11} className={cfg.color} />}
        </div>
        <span className="text-[11px] font-{{fontMono}} text-text-secondary flex-1">{tool}</span>
        {duration && <span className="text-[10px] text-text-tertiary">· {duration}s</span>}
        <span className={cn("text-[9px] font-medium px-1.5 py-0.5 rounded-full", status === "success" ? "bg-success/10 text-success" : status === "error" ? "bg-danger/10 text-danger" : "bg-bg-elevated text-text-tertiary")}>{cfg.label}</span>
        <ChevronDown size={11} className={cn("text-text-tertiary transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="border-t border-border/50 p-2.5 space-y-2 bg-bg-app/50">
          {input && <div><div className="text-[10px] text-text-tertiary uppercase tracking-wide mb-1">输入</div><pre className="text-[10px] font-{{fontMono}} text-text-secondary bg-bg-elevated rounded p-2 overflow-x-auto">{JSON.stringify(input, null, 2)}</pre></div>}
          {output && <div><div className="text-[10px] text-text-tertiary uppercase tracking-wide mb-1">输出</div><pre className="text-[10px] font-{{fontMono}} text-text-secondary bg-bg-elevated rounded p-2 overflow-x-auto">{JSON.stringify(output, null, 2)}</pre></div>}
          {status === "error" && errorMessage && <div className="text-[10px] text-danger">{errorMessage}</div>}
          {status === "error" && onRetry && <button onClick={onRetry} className="text-[11px] text-{{primaryColor}} font-medium">重试</button>}
        </div>
      )}
    </div>
  );
}
