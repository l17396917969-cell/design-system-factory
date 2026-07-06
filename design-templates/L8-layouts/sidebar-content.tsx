// Sidebar+Content Layout · L8
// Token: {{bgBase}}

"use client";
import { ReactNode } from "react";

export function SidebarContent({ sidebar, children, sidebarWidth = "240px" }: { sidebar: ReactNode; children: ReactNode; sidebarWidth?: string }) {
  return (
    <div className="flex h-full bg-{{bgBase}}">
      <aside className="shrink-0 border-r border-border overflow-y-auto" style={{ width: sidebarWidth }}>{sidebar}</aside>
      <main className="flex-1 min-w-0 overflow-auto">{children}</main>
    </div>
  );
}
