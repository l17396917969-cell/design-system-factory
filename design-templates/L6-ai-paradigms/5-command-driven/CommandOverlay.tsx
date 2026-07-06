// CommandOverlay · L6 范式5 ⌘K 驱动
// 命令面板浮层：搜索+分组+快捷键导航+AI 结果
// Token: {{primaryColor}} {{radiusCard}} {{radiusSheet}} {{fontSans}} {{fontMono}}

"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import { Search, CornerDownLeft, ArrowRight, X, Clock, Hash, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  shortcut?: string;
  icon?: ReactNode;
  group?: string;
  action?: () => void;
  type?: "action" | "navigate" | "ai";
}

interface CommandOverlayProps {
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
  placeholder?: string;
  onSearch?: (query: string) => Promise<CommandItem[]>;
  className?: string;
}

export function CommandOverlay({ open, onClose, items, placeholder = "输入指令...", onSearch, className }: CommandOverlayProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [aiResults, setAiResults] = useState<CommandItem[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = items.filter((item) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return item.label.toLowerCase().includes(q) || item.description?.toLowerCase().includes(q);
  });

  const allResults = [...filtered, ...aiResults];
  const grouped = allResults.reduce((acc, item) => {
    const g = item.group || "命令";
    if (!acc[g]) acc[g] = [];
    acc[g].push(item);
    return acc;
  }, {} as Record<string, CommandItem[]>);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setAiResults([]);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowDown") { e.preventDefault(); setSelected((s) => Math.min(s + 1, allResults.length - 1)); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); return; }
      if (e.key === "Enter" && allResults[selected]) {
        e.preventDefault();
        allResults[selected].action?.();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, selected, allResults, onClose]);

  useEffect(() => {
    if (listRef.current) {
      const el = listRef.current.children[selected] as HTMLElement;
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [selected]);

  useEffect(() => {
    if (!onSearch || !query) { setAiResults([]); return; }
    const timer = setTimeout(async () => {
      setLoading(true);
      try { const r = await onSearch(query); setAiResults(r); } catch {}
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  if (!open) return null;

  return (
    <div className={cn("fixed inset-0 z-50 flex items-start justify-center pt-[15vh]", className)}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="relative w-full max-w-lg rounded-{{radiusSheet}} border border-border bg-{{bgCard}} shadow-2xl overflow-hidden font-{{fontSans}}">
        {/* Search */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <Search size={16} className="text-text-tertiary shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-[14px] text-text-primary placeholder:text-text-tertiary focus:outline-none"
          />
          {loading && <Bot size={14} className="text-{{primaryColor}} animate-pulse" />}
          <kbd className="text-[10px] text-text-tertiary bg-bg-elevated px-1.5 py-0.5 rounded font-{{fontMono}}">esc</kbd>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-80 overflow-y-auto p-2">
          {Object.entries(grouped).map(([group, groupItems]) => (
            <div key={group}>
              <div className="text-[10px] text-text-tertiary font-semibold uppercase tracking-wider px-2 py-1.5">{group}</div>
              {groupItems.map((item, gi) => {
                const idx = allResults.indexOf(item);
                const isSelected = idx === selected;
                return (
                  <button
                    key={item.id}
                    onClick={() => { item.action?.(); onClose(); }}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-{{radiusCard}} transition-colors duration-100 text-left",
                      isSelected ? "bg-{{primaryColor}}/10 text-text-primary" : "text-text-secondary hover:bg-bg-hover/50"
                    )}
                  >
                    <span className={cn("w-8 h-8 rounded-md flex items-center justify-center shrink-0",
                      isSelected ? "bg-{{primaryColor}}/20 text-{{primaryColor}}" : "bg-bg-elevated text-text-tertiary"
                    )}>
                      {item.icon || (item.type === "ai" ? <Bot size={15} /> : <Hash size={15} />)}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="text-[13px] font-medium block">{item.label}</span>
                      {item.description && <span className="text-[11px] text-text-tertiary block truncate">{item.description}</span>}
                    </span>
                    {item.shortcut && (
                      <kbd className="text-[10px] text-text-tertiary bg-bg-elevated px-1.5 py-0.5 rounded font-{{fontMono}} shrink-0">{item.shortcut}</kbd>
                    )}
                    {isSelected && <CornerDownLeft size={12} className="text-text-tertiary shrink-0" />}
                  </button>
                );
              })}
            </div>
          ))}
          {allResults.length === 0 && (
            <div className="py-8 text-center text-[13px] text-text-tertiary">
              {query ? "无匹配结果" : "暂无可用命令"}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-4 py-2 border-t border-border/50 text-[10px] text-text-tertiary">
          <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 bg-bg-elevated rounded font-{{fontMono}}">↑↓</kbd> 导航</span>
          <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 bg-bg-elevated rounded font-{{fontMono}}">↵</kbd> 选择</span>
          <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 bg-bg-elevated rounded font-{{fontMono}}">esc</kbd> 关闭</span>
        </div>
      </div>
    </div>
  );
}
