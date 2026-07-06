// Input · L5 基础组件
// Token: rounded-input font-sans brand-500 200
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
          <label htmlFor={id} className="block text-[12px] font-medium text-secondary mb-1.5 font-sans">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary">{leftIcon}</span>
          )}
          <input
            ref={ref}
            id={id}
            type={type}
            disabled={disabled}
            className={cn(
              "w-full rounded-input border bg-card px-3 py-2.5 text-[14px] text-primary font-sans",
              "placeholder:text-tertiary outline-none",
              "transition-colors duration-200",
              "disabled:opacity-40 disabled:cursor-not-allowed",
              error
                ? "border-danger focus:ring-2 focus:ring-danger/20"
                : "border-border focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15",
              leftIcon && "pl-9",
              rightIcon && "pr-9"
            )}
            {...props}
          />
          {clearable && props.value && (
            <button onClick={onClear} className="absolute right-3 top-1/2 -translate-y-1/2 text-tertiary hover:text-secondary">✕</button>
          )}
          {!clearable && rightIcon && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-tertiary">{rightIcon}</span>
          )}
        </div>
        {error && <p className="mt-1.5 text-[11px] text-danger font-sans">{error}</p>}
        {helperText && !error && <p className="mt-1.5 text-[11px] text-tertiary font-sans">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
