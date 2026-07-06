// Dropdown Menu · L5 基础组件
// Radix DropdownMenu wrapper
// Token: {{radiusCard}} {{fontSans}} {{hoverDuration}}

"use client";

import { ReactNode } from "react";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";

export function DropdownMenu({ children }: { children: ReactNode }) {
  return <DropdownPrimitive.Root>{children}</DropdownPrimitive.Root>;
}

export function DropdownTrigger({ children, ...props }: DropdownPrimitive.DropdownMenuTriggerProps) {
  return <DropdownPrimitive.Trigger asChild {...props}>{children}</DropdownPrimitive.Trigger>;
}

export function DropdownContent({ children, align = "start", className }: { children: ReactNode; align?: "start" | "center" | "end"; className?: string }) {
  return (
    <DropdownPrimitive.Portal>
      <DropdownPrimitive.Content
        align={align}
        sideOffset={6}
        className={cn(
          "z-50 min-w-[180px] rounded-{{radiusCard}} border border-border bg-{{bgCard}} shadow-lg p-1",
          "animate-in fade-in zoom-in-95 duration-100",
          className
        )}
      >
        {children}
      </DropdownPrimitive.Content>
    </DropdownPrimitive.Portal>
  );
}

export function DropdownItem({ children, onClick, disabled, destructive, className }: {
  children: ReactNode; onClick?: () => void; disabled?: boolean; destructive?: boolean; className?: string;
}) {
  return (
    <DropdownPrimitive.Item
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex items-center gap-2 px-2.5 py-2 text-[13px] rounded-{{radiusButton}} cursor-pointer outline-none",
        "text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors duration-{{hoverDuration}}",
        "data-[disabled]:opacity-40 data-[disabled]:cursor-not-allowed",
        destructive && "text-danger hover:bg-danger/10",
        className
      )}
    >
      {children}
    </DropdownPrimitive.Item>
  );
}

export function DropdownSeparator() {
  return <DropdownPrimitive.Separator className="h-px bg-border my-1" />;
}

export function DropdownLabel({ children }: { children: ReactNode }) {
  return <DropdownPrimitive.Label className="px-2.5 py-1.5 text-[10px] font-medium text-text-tertiary uppercase tracking-wide">{children}</DropdownPrimitive.Label>;
}
