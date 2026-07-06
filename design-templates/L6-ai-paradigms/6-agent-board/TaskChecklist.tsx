// TaskChecklist · L6 范式6 Agent 看板核心组件
// Agent 任务步骤清单，每步有状态指示
// Token: {{primaryColor}} {{fontSans}} {{hoverDuration}}

"use client";

import { Check, Loader2, AlertTriangle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

type StepStatus = "pending" | "running" | "done" | "error" | "waiting_human";

interface Step {
  id: string; label: string; status: StepStatus; detail?: string; duration?: number;
}

interface TaskChecklistProps {
  steps: Step[];
  title?: string;
  className?: string;
}

const statusIcon: Record<StepStatus, any> = {
  pending: Clock, running: Loader2, done: Check, error: AlertTriangle, waiting_human: Clock,
};
const statusColor: Record<StepStatus, string> = {
  pending: "text-text-tertiary", running: "text-{{primaryColor}}", done: "text-success", error: "text-danger", waiting_human: "text-warning",
};

export function TaskChecklist({ steps, title, className }: TaskChecklistProps) {
  return (
    <div className={cn("space-y-1 font-{{fontSans}}", className)}>
      {title && <h3 className="text-[13px] font-semibold text-text-primary mb-3">{title}</h3>}
      {steps.map((step, i) => {
        const Icon = statusIcon[step.status];
        const isLast = i === steps.length - 1;
        return (
          <div key={step.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className={cn("w-6 h-6 rounded-full flex items-center justify-center border-2",
                step.status === "done" ? "bg-success/10 border-success" :
                step.status === "running" ? "bg-{{primaryColor}}/10 border-{{primaryColor}}" :
                step.status === "error" ? "bg-danger/10 border-danger" :
                step.status === "waiting_human" ? "bg-warning/10 border-warning" :
                "bg-transparent border-border"
              )}>
                {step.status === "running" ? <Loader2 size={12} className="text-{{primaryColor}} animate-spin" /> :
                 step.status === "done" ? <Check size={12} className="text-success" /> :
                 step.status === "error" ? <AlertTriangle size={11} className="text-danger" /> :
                 <span className="text-[10px] text-text-tertiary">{i+1}</span>}
              </div>
              {!isLast && <div className={cn("w-px flex-1 mt-1", step.status === "done" ? "bg-success/30" : "bg-border")} />}
            </div>
            <div className={cn("pb-3", isLast && "pb-0")}>
              <div className={cn("text-[13px]", step.status === "running" ? "text-text-primary font-medium" : "text-text-secondary")}>{step.label}</div>
              {step.detail && <div className="text-[11px] text-text-tertiary mt-0.5">{step.detail}</div>}
              {step.duration && <div className="text-[10px] text-text-tertiary font-mono mt-1">{step.duration}s</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
