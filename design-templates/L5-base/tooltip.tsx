// Tooltip · L5 基础组件
// Radix Tooltip wrapper
// Token: {{radiusButton}} {{fontSans}} {{hoverDuration}}

"use client";

import { ReactNode } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

interface TooltipProps {
  content: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  delay?: number;
  children: ReactNode;
  className?: string;
}

export function Tooltip({ content, side = "top", delay = 300, children, className }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delay}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={5}
            className={cn(
              "z-50 max-w-[280px] rounded-{{radiusButton}} border border-border bg-{{bgCard}} px-3 py-2",
              "text-[12px] text-text-secondary font-{{fontSans}} shadow-md",
              "animate-in fade-in zoom-in-95 duration-{{hoverDuration}}",
              className
            )}
          >
            {content}
            <TooltipPrimitive.Arrow className="fill-border" />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
