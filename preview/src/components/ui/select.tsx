// Select · L5 基础组件
// Variants: native / combobox (Radix-based searchable)
// Token: rounded-input brand-500 font-sans 200

"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectOption { value: string; label: string; disabled?: boolean; }

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  error?: string;
  className?: string;
}

export function Select({ options, value, onChange, placeholder = "请选择", disabled, searchable, clearable, error, className }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = options.find((o) => o.value === value);
  const filtered = searchable ? options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())) : options;

  return (
    <div ref={ref} className={cn("relative font-sans", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className={cn(
          "w-full flex items-center gap-2 rounded-input border px-3 py-2.5 text-[14px] outline-none transition-colors duration-200",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          error ? "border-danger" : open ? "border-brand-500 ring-2 ring-brand-500/15" : "border-border bg-card",
          !selected && "text-tertiary"
        )}
      >
        <span className="flex-1 text-left truncate">{selected ? selected.label : placeholder}</span>
        {clearable && selected && (
          <span onClick={(e) => { e.stopPropagation(); onChange?.(""); }} className="text-tertiary hover:text-secondary"><X size={13} /></span>
        )}
        <ChevronDown size={14} className={cn("text-tertiary shrink-0 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute z-20 mt-1 w-full rounded-card border border-border bg-card shadow-lg overflow-hidden">
          {searchable && (
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索…"
              className="w-full bg-transparent px-3 py-2 text-[13px] text-primary placeholder:text-tertiary outline-none border-b border-border"
            />
          )}
          <div className="max-h-60 overflow-auto py-1">
            {filtered.length === 0 ? (
              <div className="px-3 py-4 text-center text-[12px] text-tertiary">无匹配选项</div>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt.value}
                  disabled={opt.disabled}
                  onClick={() => { onChange?.(opt.value); setOpen(false); setQuery(""); }}
                  className={cn(
                    "w-full text-left px-3 py-2 text-[13px] transition-colors duration-200",
                    opt.value === value ? "bg-brand-500/10 text-brand-500 font-medium" : "text-secondary hover:bg-hover",
                    opt.disabled && "opacity-30 cursor-not-allowed"
                  )}
                >
                  {opt.label}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
