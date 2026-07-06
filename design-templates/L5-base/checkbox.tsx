// Checkbox + Switch · L5 基础组件
// Checkbox: unchecked / checked / indeterminate / disabled
// Switch: on / off / disabled
// Token: {{primaryColor}} {{hoverDuration}} {{radiusButton}} {{fontSans}}

"use client";

import { forwardRef, InputHTMLAttributes, useState } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

// ===== Checkbox =====
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, indeterminate, className, disabled, ...props }, ref) => {
    return (
      <label className={cn("inline-flex items-center gap-2.5 cursor-pointer font-{{fontSans}}", disabled && "opacity-40 cursor-not-allowed", className)}>
        <div className="relative flex items-center justify-center">
          <input
            ref={ref}
            type="checkbox"
            disabled={disabled}
            className="sr-only"
            {...props}
          />
          <div className={cn(
            "w-4 h-4 rounded-{{radiusButton}} border-2 flex items-center justify-center transition-colors duration-{{hoverDuration}}",
            props.checked || indeterminate
              ? "bg-{{primaryColor}} border-{{primaryColor}}"
              : "border-text-tertiary hover:border-{{primaryColor}}"
          )}>
            {props.checked && <Check size={11} className="text-white" strokeWidth={3} />}
            {indeterminate && <Minus size={11} className="text-white" strokeWidth={3} />}
          </div>
        </div>
        {label && <span className="text-[13px] text-text-secondary select-none">{label}</span>}
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

// ===== Switch =====
interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export function Switch({ checked = false, onChange, disabled, label, className }: SwitchProps) {
  return (
    <label className={cn("inline-flex items-center gap-2.5 cursor-pointer font-{{fontSans}}", disabled && "opacity-40 cursor-not-allowed", className)}>
      <button
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={cn(
          "relative w-9 h-5 rounded-full transition-colors duration-{{hoverDuration}}",
          checked ? "bg-{{primaryColor}}" : "bg-bg-elevated border border-border"
        )}
      >
        <span className={cn(
          "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-{{hoverDuration}}",
          checked ? "left-[18px]" : "left-0.5"
        )} />
      </button>
      {label && <span className="text-[13px] text-text-secondary select-none">{label}</span>}
    </label>
  );
}
