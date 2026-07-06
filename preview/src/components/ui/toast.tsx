// Toast/Sonner · L5 基础组件
// Wraps sonner with design system theme
// Types: success / error / warning / info
// Token: rounded-card font-sans brand-500

"use client";

import { Toaster as SonnerToaster, toast } from "sonner";
import { CheckCircle2, XCircle, AlertTriangle, Info } from "lucide-react";

const iconMap = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const colorMap = {
  success: "border-success/30",
  error: "border-danger/30",
  warning: "border-warning/30",
  info: "border-brand-500/30",
};

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      toastOptions={{
        className: "rounded-card border bg-card shadow-lg font-sans",
        duration: 4000,
      }}
    />
  );
}

export function showToast(type: keyof typeof iconMap, message: string, description?: string) {
  const Icon = iconMap[type];
  toast.custom((t) => (
    <div className={cn("flex items-start gap-3 p-4 rounded-card border bg-card shadow-lg", colorMap[type])}>
      <Icon size={18} className={cn("shrink-0 mt-0.5", type === "success" ? "text-success" : type === "error" ? "text-danger" : type === "warning" ? "text-warning" : "text-brand-500")} />
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-medium text-primary font-sans">{message}</div>
        {description && <div className="text-[12px] text-tertiary mt-0.5">{description}</div>}
      </div>
    </div>
  ));
}

export { toast };
