// Tabs · L5 基础组件
// Radix Tabs wrapper
// Variants: underline / pills / enclosed
// Token: {{primaryColor}} {{fontSans}} {{hoverDuration}} {{radiusButton}}

"use client";

import { ReactNode } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

type TabsVariant = "underline" | "pills" | "enclosed";

const variantStyles: Record<TabsVariant, { list: string; trigger: string; active: string }> = {
  underline: {
    list: "gap-1 border-b border-border",
    trigger: "px-3 py-2 text-[13px] font-{{fontSans}} text-text-tertiary hover:text-text-primary transition-colors duration-{{hoverDuration}} border-b-2 border-transparent -mb-[1px]",
    active: "text-text-primary border-b-2 border-{{primaryColor}}",
  },
  pills: {
    list: "gap-1",
    trigger: "px-3 py-1.5 text-[13px] font-{{fontSans}} text-text-tertiary hover:text-text-primary hover:bg-bg-hover rounded-{{radiusButton}} transition-colors duration-{{hoverDuration}}",
    active: "text-text-primary bg-{{primaryColor}}/10",
  },
  enclosed: {
    list: "gap-0 border border-border rounded-{{radiusButton}} overflow-hidden bg-bg-elevated",
    trigger: "px-3 py-2 text-[13px] font-{{fontSans}} text-text-tertiary hover:text-text-primary hover:bg-bg-hover transition-colors duration-{{hoverDuration}} border-r border-border last:border-r-0",
    active: "text-text-primary bg-{{bgCard}}",
  },
};

interface TabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
  items: { value: string; label: string; content: ReactNode; disabled?: boolean }[];
  className?: string;
}

export function Tabs({ defaultValue, value, onValueChange, variant = "underline", items, className }: TabsProps) {
  const styles = variantStyles[variant];

  return (
    <TabsPrimitive.Root defaultValue={defaultValue} value={value} onValueChange={onValueChange} className={className}>
      <TabsPrimitive.List className={cn("flex", styles.list)}>
        {items.map((item) => (
          <TabsPrimitive.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(styles.trigger, "data-[state=active]:" + styles.active, "disabled:opacity-30 disabled:cursor-not-allowed")}
          >
            {item.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {items.map((item) => (
        <TabsPrimitive.Content key={item.value} value={item.value} className="pt-3">
          {item.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}
