// Command Palette (⌘K) · L5 基础组件
// cmdk wrapper with design system theme
// Token: rounded-sheet bg-card brand-500 font-sans font-mono 200

"use client";

import { useEffect, useState, ReactNode } from "react";
import { Command as Cmdk } from "cmdk";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon?: ReactNode;
  onSelect: () => void;
}

interface CommandProps {
  items: CommandItem[];
  placeholder?: string;
}

export function Command({ items, placeholder = "输入命令或搜索…" }: CommandProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen((v) => !v); }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  if (!open) return null;

  const filtered = items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()));
  const groups = [...new Set(filtered.map((i) => i.group))];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div className="w-full max-w-[640px] rounded-sheet border border-border bg-card shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <Cmdk loop>
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <Search size={15} className="text-tertiary shrink-0" />
            <Cmdk.Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder={placeholder}
              className="flex-1 bg-transparent outline-none text-[14px] text-primary placeholder:text-tertiary font-sans"
            />
            <kbd className="text-[10px] font-mono text-tertiary bg-elevated px-1.5 py-0.5 rounded-button border border-border">Esc</kbd>
          </div>
          <Cmdk.List className="max-h-[380px] overflow-y-auto p-2">
            <Cmdk.Empty className="py-10 text-center text-[13px] text-tertiary">没有匹配项</Cmdk.Empty>
            {groups.map((group) => (
              <Cmdk.Group key={group} heading={group} className="text-[10px] text-tertiary uppercase tracking-wide font-semibold px-2 py-1.5">
                {filtered.filter((i) => i.group === group).map((item) => (
                  <Cmdk.Item
                    key={item.id}
                    onSelect={() => { item.onSelect(); setOpen(false); }}
                    className="flex items-center gap-3 px-2 py-2 rounded-button text-[13px] text-secondary cursor-pointer font-sans data-[selected=true]:bg-brand-500/10 data-[selected=true]:text-brand-500 transition-colors duration-200"
                  >
                    {item.icon}
                    <span className="flex-1">{item.label}</span>
                    {item.hint && <span className="text-[10px] text-tertiary">{item.hint}</span>}
                  </Cmdk.Item>
                ))}
              </Cmdk.Group>
            ))}
          </Cmdk.List>
          <div className="flex items-center justify-between px-3 py-2 border-t border-border text-[10px] text-tertiary font-mono">
            <span><kbd className="text-[10px] bg-elevated px-1 rounded">↑↓</kbd> 导航</span>
            <span><kbd className="text-[10px] bg-elevated px-1 rounded">↵</kbd> 选择</span>
            <span>⌘K 打开</span>
          </div>
        </Cmdk>
      </div>
    </div>
  );
}
