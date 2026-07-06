// Header+Content Layout · L8
// Token: bg-app bg-card

"use client";
import { ReactNode } from "react";

export function HeaderContent({ header, children }: { header: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col h-full bg-bg-app">
      <header className="shrink-0 h-14 border-b border-border bg-bg-card/80 backdrop-blur-sm flex items-center px-6">{header}</header>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
