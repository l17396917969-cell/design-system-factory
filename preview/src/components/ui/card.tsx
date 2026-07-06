// Card · L5 基础组件
// Token: rounded-card bg-card bg-app 200
// Variants: default / glass / gradient / bordered
// Slots: Card / CardHeader / CardTitle / CardBody / CardFooter

"use client";

import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardVariant = "default" | "glass" | "gradient" | "bordered";

const variantStyles: Record<CardVariant, string> = {
  default:  "rounded-card border border-border bg-card",
  glass:    "rounded-card border border-white/10 bg-white/[0.03] backdrop-blur-xl",
  gradient: "rounded-card border-0 bg-gradient-to-br from-brand-500/5 to-transparent shadow-sm",
  bordered: "rounded-card border-2 border-brand-500/20 bg-card",
};

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

export function Card({ variant = "default", className, children, ...props }: CardProps) {
  return (
    <div className={cn(variantStyles[variant], "overflow-hidden transition-shadow duration-200 hover:shadow-sm", className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center justify-between px-4 py-3 border-b border-border/50", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("text-[13px] font-semibold text-primary", className)} {...props}>
      {children}
    </div>
  );
}

export function CardBody({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-4", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center justify-between px-4 py-3 border-t border-border/50 bg-app/50", className)} {...props}>
      {children}
    </div>
  );
}
