// Card · L5 基础组件
// Token: {{radiusCard}} {{bgCard}} {{bgBase}} {{hoverDuration}}
// Variants: default / glass / gradient / bordered
// Slots: Card / CardHeader / CardTitle / CardBody / CardFooter

"use client";

import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardVariant = "default" | "glass" | "gradient" | "bordered";

const variantStyles: Record<CardVariant, string> = {
  default:  "rounded-{{radiusCard}} border border-border bg-{{bgCard}}",
  glass:    "rounded-{{radiusCard}} border border-white/10 bg-white/[0.03] backdrop-blur-xl",
  gradient: "rounded-{{radiusCard}} border-0 bg-gradient-to-br from-{{primaryColor}}/5 to-transparent shadow-sm",
  bordered: "rounded-{{radiusCard}} border-2 border-{{primaryColor}}/20 bg-{{bgCard}}",
};

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

export function Card({ variant = "default", className, children, ...props }: CardProps) {
  return (
    <div className={cn(variantStyles[variant], "overflow-hidden transition-shadow duration-{{hoverDuration}} hover:shadow-sm", className)} {...props}>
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
    <div className={cn("text-[13px] font-semibold text-text-primary", className)} {...props}>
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
    <div className={cn("flex items-center justify-between px-4 py-3 border-t border-border/50 bg-{{bgBase}}/50", className)} {...props}>
      {children}
    </div>
  );
}
