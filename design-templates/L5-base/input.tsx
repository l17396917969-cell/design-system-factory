// Input · L5 基础组件
// Token: {{radiusInput}} {{fontSans}} {{primaryColor}} {{hoverDuration}}
// Types: text / email / password / number / search
// States: normal / focus / disabled / error

"use client";

import { forwardRef, InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type InputType = "text" | "email" | "password" | "number" | "search";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  type?: InputType;
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ type = "text", label, helperText, error, leftIcon, rightIcon, clearable, onClear, fullWidth, className, disabled, ...props }, ref) => {
    const id = props.id || props.name;
    return (
      <div className={cn(fullWidth && "w-full", className)}>
        {label && (
          <label htmlFor={id} className="block text-[12px] font-medium text-text-secondary mb-1.5 font-{{fontSans}}">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary">{leftIcon}</span>
          )}
          <input
            ref={ref}
            id={id}
            type={type}
            disabled={disabled}
            className={cn(
              "w-full rounded-{{radiusInput}} border bg-{{bgCard}} px-3 py-2.5 text-[14px] text-text-primary font-{{fontSans}}",
              "placeholder:text-text-tertiary outline-none",
              "transition-colors duration-{{hoverDuration}}",
              "disabled:opacity-40 disabled:cursor-not-allowed",
              error
                ? "border-danger focus:ring-2 focus:ring-danger/20"
                : "border-border focus:border-{{primaryColor}} focus:ring-2 focus:ring-{{primaryColor}}/15",
              leftIcon && "pl-9",
              rightIcon && "pr-9"
            )}
            {...props}
          />
          {clearable && props.value && (
            <button onClick={onClear} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-secondary">✕</button>
          )}
          {!clearable && rightIcon && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary">{rightIcon}</span>
          )}
        </div>
        {error && <p className="mt-1.5 text-[11px] text-danger font-{{fontSans}}">{error}</p>}
        {helperText && !error && <p className="mt-1.5 text-[11px] text-text-tertiary font-{{fontSans}}">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
