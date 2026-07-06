// Skeleton · L5 基础组件
// Variants: text / card / avatar / table-row / paragraph
// Animation: shimmer (gradient sweep)
// Token: {{radiusCard}} {{radiusButton}}

"use client";

import { cn } from "@/lib/utils";

type SkeletonVariant = "text" | "card" | "avatar" | "table-row" | "paragraph";

interface SkeletonProps {
  variant?: SkeletonVariant;
  lines?: number;
  className?: string;
}

function SkeletonBox({ className }: { className?: string }) {
  return (
    <div className={cn(
      "animate-shimmer rounded-{{radiusButton}} bg-gradient-to-r from-bg-elevated via-bg-hover to-bg-elevated bg-[length:200%_100%]",
      className
    )} />
  );
}

export function Skeleton({ variant = "text", lines = 1, className }: SkeletonProps) {
  if (variant === "card") {
    return (
      <div className={cn("rounded-{{radiusCard}} border border-border bg-{{bgCard}} p-4 space-y-3", className)}>
        <SkeletonBox className="h-4 w-24" />
        <SkeletonBox className="h-8 w-40" />
        <SkeletonBox className="h-3 w-full" />
        <SkeletonBox className="h-3 w-3/4" />
      </div>
    );
  }

  if (variant === "avatar") {
    return <SkeletonBox className={cn("rounded-full", className)} />;
  }

  if (variant === "table-row") {
    return (
      <div className={cn("flex items-center gap-4 py-3", className)}>
        <SkeletonBox className="h-4 w-24" />
        <SkeletonBox className="h-4 w-32" />
        <SkeletonBox className="h-4 w-20 ml-auto" />
      </div>
    );
  }

  if (variant === "paragraph") {
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: lines }).map((_, i) => (
          <SkeletonBox key={i} className={cn("h-3", i === lines - 1 ? "w-2/3" : "w-full")} />
        ))}
      </div>
    );
  }

  // text (default)
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonBox key={i} className="h-3 w-full" />
      ))}
    </div>
  );
}
