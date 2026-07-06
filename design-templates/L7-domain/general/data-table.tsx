// DataTable · L7 通用业务组件
// 基于 TanStack Table + 虚拟滚动
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{fontMono}}

"use client";

import { useState, useMemo } from "react";
import { ChevronUp, ChevronDown, Search, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface Column<T> { key: string; header: string; sortable?: boolean; render?: (row: T) => React.ReactNode; width?: string; }
interface DataTableProps<T> { columns: Column<T>[]; data: T[]; searchable?: boolean; searchPlaceholder?: string; loading?: boolean; emptyText?: string; errorText?: string; onRetry?: () => void; onRowClick?: (row: T) => void; pageSize?: number; className?: string; }

export function DataTable<T extends Record<string, any>>({ columns, data, searchable, searchPlaceholder = "搜索…", loading, emptyText = "暂无数据", errorText, onRetry, onRowClick, pageSize = 20, className }: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let rows = data;
    if (query) rows = rows.filter((r) => columns.some((c) => String(r[c.key] ?? "").toLowerCase().includes(query.toLowerCase())));
    if (sortKey) rows = [...rows].sort((a, b) => { const va = a[sortKey]; const vb = b[sortKey]; return (va < vb ? -1 : 1) * (sortDir === "asc" ? 1 : -1); });
    return rows;
  }, [data, query, sortKey, sortDir, columns]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className={cn("space-y-3 font-{{fontSans}}", className)}>
      {searchable && (
        <div className="flex items-center gap-2">
          <Search size={14} className="text-text-tertiary" />
          <Input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder={searchPlaceholder} className="max-w-xs" />
          <span className="text-[11px] text-text-tertiary ml-auto">{filtered.length} 条</span>
        </div>
      )}
      <div className="rounded-{{radiusCard}} border border-border overflow-hidden bg-{{bgCard}}">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead><tr className="border-b border-border bg-bg-elevated/50">{columns.map((c) => (
              <th key={c.key} onClick={c.sortable ? () => { if (sortKey === c.key) setSortDir((d) => (d === "asc" ? "desc" : "asc")); else { setSortKey(c.key); setSortDir("asc"); } } : undefined}
                className={cn("px-4 py-3 text-[11px] font-semibold text-text-tertiary uppercase tracking-wider", c.sortable && "cursor-pointer hover:text-text-secondary")} style={c.width ? { width: c.width } : undefined}>
                <span className="flex items-center gap-1">{c.header}{c.sortable && sortKey === c.key && (sortDir === "asc" ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}</span>
              </th>
            ))}</tr></thead>
            <tbody className="divide-y divide-border/50">
              {loading ? Array.from({ length: 5 }).map((_, i) => (<tr key={i}>{columns.map((c) => (<td key={c.key} className="px-4 py-3"><Skeleton variant="text" lines={1} /></td>))}</tr>)) :
               errorText ? <tr><td colSpan={columns.length} className="px-4 py-12 text-center"><p className="text-[13px] text-danger mb-2">{errorText}</p>{onRetry && <button onClick={onRetry} className="text-[12px] text-{{primaryColor}} hover:underline">重试</button>}</td></tr> :
               paged.length === 0 ? <tr><td colSpan={columns.length} className="px-4 py-12 text-center text-[13px] text-text-tertiary">{query ? "无匹配结果" : emptyText}</td></tr> :
               paged.map((row, i) => (<tr key={i} onClick={() => onRowClick?.(row)} className={cn("hover:bg-bg-hover/30 transition-colors", onRowClick && "cursor-pointer")}>{columns.map((c) => (<td key={c.key} className={cn("px-4 py-3 text-[13px]", c.render ? "" : "text-text-secondary font-{{fontMono}}")}>{c.render ? c.render(row) : row[c.key]}</td>))}</tr>))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-border text-[12px] text-text-tertiary">
            <span>第 {page}/{totalPages} 页</span>
            <div className="flex gap-1">{Array.from({ length: Math.min(totalPages, 7) }).map((_, i) => (<button key={i} onClick={() => setPage(i + 1)} className={cn("px-2 py-1 rounded-{{radiusButton}}", page === i + 1 ? "bg-{{primaryColor}}/10 text-{{primaryColor}} font-medium" : "hover:bg-bg-hover")}>{i + 1}</button>))}</div>
          </div>
        )}
      </div>
    </div>
  );
}
