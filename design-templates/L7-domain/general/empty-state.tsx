// EmptyState · L7 通用业务组件
// Token: {{primaryColor}} {{fontSans}} {{radiusButton}}

"use client";

import { ReactNode } from "react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon?: ReactNode;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({ icon, title = "暂无数据", description, actionLabel, onAction, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 px-4 text-center font-{{fontSans}}", className)}>
      <div className="w-16 h-16 rounded-2xl bg-bg-elevated border border-border flex items-center justify-center mb-4 text-text-tertiary">
        {icon || <Inbox size={28} />}
      </div>
      <h3 className="text-[15px] font-semibold text-text-primary mb-1.5">{title}</h3>
      {description && <p className="text-[13px] text-text-tertiary max-w-sm mb-4">{description}</p>}
      {actionLabel && onAction && <Button variant="secondary" size="sm" onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}
