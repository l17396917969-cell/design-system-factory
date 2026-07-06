// Table · L5 基础组件
// Token: {{radiusCard}} {{fontSans}} {{fontMono}} {{bgCard}} {{bgBase}} {{hoverDuration}}
// Features: striped / hover-row / sticky-header

"use client";

import { HTMLAttributes, ReactNode, useState } from "react";
import { ChevronUp, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Column<T = any> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  className?: string;
  width?: string;
}

interface TableProps<T = any> {
  columns: Column<T>[];
  data: T[];
  striped?: boolean;
  hoverable?: boolean;
  stickyHeader?: boolean;
  loading?: boolean;
  emptyText?: string;
  errorText?: string;
  onRetry?: () => void;
  onRowClick?: (row: T) => void;
  className?: string;
}

export function Table<T extends Record<string, any>>({
  columns, data, striped, hoverable, stickyHeader,
  loading, emptyText = "暂无数据", errorText, onRetry,
  onRowClick, className,
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const sorted = sortKey
    ? [...data].sort((a, b) => {
        const va = a[sortKey]; const vb = b[sortKey];
        if (va < vb) return sortDir === "asc" ? -1 : 1;
        if (va > vb) return sortDir === "asc" ? 1 : -1;
        return 0;
      })
    : data;

  const handleSort = (key: string) => {
    if (sortKey === key) { setSortDir(d => d === "asc" ? "desc" : "asc"); }
    else { setSortKey(key); setSortDir("asc"); }
  };

  return (
    <div className={cn("rounded-{{radiusCard}} border border-border overflow-hidden bg-{{bgCard}}", className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-left font-{{fontSans}}">
          <thead>
            <tr className={cn("border-b border-border bg-{{bgBase}}/50", stickyHeader && "sticky top-0 z-10 backdrop-blur-sm")}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={col.sortable ? () => handleSort(col.key) : undefined}
                  className={cn(
                    "px-4 py-3 text-[11px] font-semibold text-text-tertiary uppercase tracking-wider",
                    col.sortable && "cursor-pointer hover:text-text-secondary select-none",
                    col.className
                  )}
                  style={col.width ? { width: col.width } : undefined}
                >
                  <span className="flex items-center gap-1">
                    {col.header}
                    {col.sortable && sortKey === col.key && (
                      sortDir === "asc" ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center">
                  <Loader2 size={20} className="animate-spin mx-auto text-text-tertiary" />
                </td>
              </tr>
            ) : errorText ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center">
                  <p className="text-[13px] text-danger mb-1">{errorText}</p>
                  {onRetry && <button onClick={onRetry} className="text-[12px] text-{{primaryColor}} hover:underline">重试</button>}
                </td>
              </tr>
            ) : sorted.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-[13px] text-text-tertiary">{emptyText}</td>
              </tr>
            ) : (
              sorted.map((row, i) => (
                <tr
                  key={i}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    striped && i % 2 === 0 && "bg-{{bgBase}}/20",
                    hoverable && "hover:bg-{{primaryColor}}/[0.03] transition-colors duration-{{hoverDuration}}",
                    onRowClick && "cursor-pointer"
                  )}
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn("px-4 py-2.5 text-[13px] text-text-secondary", col.className)}>
                      {col.render ? col.render(row) : <span className="font-{{fontMono}} text-text-primary">{row[col.key]}</span>}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
