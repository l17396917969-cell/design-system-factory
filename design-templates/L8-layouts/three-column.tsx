// Three-Column Layout · L8 页面布局
// Token: {{bgBase}}

"use client";

import { ReactNode } from "react";

interface ThreeColumnProps {
  left: ReactNode;
  center: ReactNode;
  right?: ReactNode;
  leftWidth?: string;
  rightWidth?: string;
  className?: string;
}

export function ThreeColumn({ left, center, right, leftWidth = "320px", rightWidth = "320px", className }: ThreeColumnProps) {
  return (
    <div className={`flex h-full bg-{{bgBase}} ${className || ""}`}>
      <div className="shrink-0 border-r border-border" style={{ width: leftWidth }}>{left}</div>
      <div className="flex-1 min-w-0 overflow-auto">{center}</div>
      {right && <div className="shrink-0 border-l border-border" style={{ width: rightWidth }}>{right}</div>}
    </div>
  );
}
