// Button · L5 基础组件
// Token 占位符: {{primaryColor}} {{primaryColorHover}} {{radiusButton}} {{fontSans}} {{hoverDuration}}
// /design-lock 生成时替换所有 {{...}} → decisions.json 的实际值

"use client";

import { forwardRef, ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type ButtonSize = "xs" | "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:   "bg-{{primaryColor}} text-white hover:bg-{{primaryColorHover}} shadow-sm",
  secondary: "bg-bg-elevated text-text-primary border border-border hover:bg-bg-hover",
  ghost:     "text-text-secondary hover:text-text-primary hover:bg-bg-hover",
  danger:    "bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25",
  outline:   "border border-border-strong text-text-primary hover:bg-bg-hover",
};

const sizeStyles: Record<ButtonSize, string> = {
  xs: "h-6 px-2 text-[11px] gap-1 rounded-{{radiusInput}}",
  sm: "h-8 px-3 text-xs gap-1.5 rounded-{{radiusButton}}",
  md: "h-10 px-4 text-sm gap-2 rounded-{{radiusButton}}",
  lg: "h-12 px-6 text-[15px] gap-2.5 rounded-{{radiusButton}}",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", loading, leftIcon, rightIcon, fullWidth, className, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center font-{{fontSans}} font-medium",
          "transition-colors duration-{{hoverDuration}}",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-{{primaryColor}} focus-visible:ring-offset-1",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {loading ? (
          <Loader2 size={size === "xs" ? 10 : size === "sm" ? 12 : 14} className="animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
