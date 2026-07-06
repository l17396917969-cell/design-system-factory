// ConfirmDialog · L7 通用业务组件
// 危险操作二次确认，HITL 关键组件
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{hoverDuration}}

"use client";

import { ReactNode, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "warning" | "default";
  onConfirm: () => void | Promise<void>;
  loading?: boolean;
  children?: ReactNode; // trigger element
}

export function ConfirmDialog({ open, onOpenChange, title, description, confirmLabel = "确认", cancelLabel = "取消", variant = "danger", onConfirm, loading, children }: ConfirmDialogProps) {
  const [submitting, setSubmitting] = useState(false);
  const isDanger = variant === "danger";
  const handleConfirm = async () => {
    setSubmitting(true);
    try { await onConfirm(); } finally { setSubmitting(false); onOpenChange(false); }
  };

  return (
    <>
      {children}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm" onClick={() => onOpenChange(false)}>
          <div className="rounded-{{radiusCard}} border border-border bg-{{bgCard}} shadow-xl p-6 max-w-[400px] w-full mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-start gap-3 mb-4">
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", isDanger ? "bg-danger/10" : "bg-warning/10")}>
                <AlertTriangle size={18} className={isDanger ? "text-danger" : "text-warning"} />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-text-primary font-{{fontSans}}">{title}</h3>
                {description && <p className="text-[13px] text-text-tertiary mt-1">{description}</p>}
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => onOpenChange(false)} disabled={submitting||loading} className="px-4 py-2 rounded-{{radiusButton}} border border-border text-[13px] text-text-secondary hover:bg-bg-hover transition-colors duration-{{hoverDuration}} font-{{fontSans}}">{cancelLabel}</button>
              <button onClick={handleConfirm} disabled={submitting||loading} className={cn("px-4 py-2 rounded-{{radiusButton}} text-[13px] font-medium text-white transition-colors duration-{{hoverDuration}} font-{{fontSans}}", isDanger ? "bg-danger hover:bg-danger/80" : "bg-{{primaryColor}} hover:bg-{{primaryColor}}/80", (submitting||loading) && "opacity-50")}>{submitting||loading ? "处理中…" : confirmLabel}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
