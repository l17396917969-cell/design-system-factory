// Avatar · L5 基础组件
// Variants: image(src) / initials / icon(fallback)
// Sizes: xs/sm/md/lg
// Token: {{primaryColor}} {{radiusButton}}

"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

type AvatarSize = "xs" | "sm" | "md" | "lg";
const sizeMap: Record<AvatarSize, string> = { xs: "w-6 h-6 text-[10px]", sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg" };

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
  online?: boolean;
  className?: string;
}

export function Avatar({ src, alt, initials, size = "md", online, className }: AvatarProps) {
  const [error, setError] = useState(false);

  if (src && !error) {
    return (
      <div className={cn("relative shrink-0", className)}>
        <img
          src={src}
          alt={alt || ""}
          onError={() => setError(true)}
          className={cn("rounded-full object-cover border border-border", sizeMap[size])}
        />
        {online !== undefined && <OnlineDot online={online} size={size} />}
      </div>
    );
  }

  return (
    <div className={cn("relative shrink-0", className)}>
      <div className={cn(
        "rounded-full bg-{{primaryColor}}/10 border border-{{primaryColor}}/20 flex items-center justify-center font-medium text-{{primaryColor}}",
        sizeMap[size]
      )}>
        {initials ? initials.slice(0, 2).toUpperCase() : <User size={size === "xs" ? 10 : size === "sm" ? 12 : size === "md" ? 14 : 18} />}
      </div>
      {online !== undefined && <OnlineDot online={online} size={size} />}
    </div>
  );
}

function OnlineDot({ online, size }: { online: boolean; size: AvatarSize }) {
  const dotSizes: Record<AvatarSize, string> = { xs: "w-1.5 h-1.5", sm: "w-2 h-2", md: "w-2.5 h-2.5", lg: "w-3 h-3" };
  return (
    <span className={cn(
      "absolute bottom-0 right-0 rounded-full border-2 border-{{bgCard}}",
      dotSizes[size],
      online ? "bg-success" : "bg-text-tertiary"
    )} />
  );
}

export function AvatarGroup({ children, max = 4, className }: { children: React.ReactNode; max?: number; className?: string }) {
  return <div className={cn("flex items-center -space-x-2", className)}>{children}</div>;
}
