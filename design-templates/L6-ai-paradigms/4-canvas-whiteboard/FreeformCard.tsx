// FreeformCard · L6 范式4 Canvas 白板
// 可自由拖拽的卡片组件
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{hoverDuration}}

"use client";

import { ReactNode, useRef } from "react";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface FreeformCardProps {
  id: string;
  x?: number; y?: number;
  title?: string;
  color?: string;
  children: ReactNode;
  onDrag?: (id: string, x: number, y: number) => void;
  className?: string;
}

export function FreeformCard({ id, x = 100, y = 100, title, color, children, onDrag, className }: FreeformCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const offset = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    offset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    const handleMove = (ev: MouseEvent) => onDrag?.(id, ev.clientX - offset.current.x, ev.clientY - offset.current.y);
    const handleUp = () => { document.removeEventListener("mousemove", handleMove); document.removeEventListener("mouseup", handleUp); };
    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseup", handleUp);
  };

  return (
    <div ref={ref} className={cn("absolute rounded-{{radiusCard}} border-2 bg-{{bgCard}} shadow-md min-w-[160px] font-{{fontSans}} cursor-default select-none", className)} style={{ left: x, top: y, borderColor: color || "var(--border)" }}>
      {(title || onDrag) && (
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border/50 cursor-grab active:cursor-grabbing" onMouseDown={handleMouseDown}>
          {onDrag && <GripVertical size={12} className="text-text-tertiary" />}
          {title && <span className="text-[12px] font-medium text-text-primary">{title}</span>}
        </div>
      )}
      <div className="p-3 text-[13px] text-text-secondary">{children}</div>
    </div>
  );
}
