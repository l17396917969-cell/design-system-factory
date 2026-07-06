// Calendar / DatePicker · L5 基础组件
// Variants: inline / popup  Modes: single / range
// Token: {{primaryColor}} {{radiusCard}} {{radiusButton}} {{fontSans}} {{hoverDuration}}

"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const MONTHS = ["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"];
const WEEKDAYS = ["日","一","二","三","四","五","六"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDay(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

interface CalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
  range?: { from?: Date; to?: Date };
  onRangeChange?: (range: { from?: Date; to?: Date }) => void;
  minDate?: Date;
  maxDate?: Date;
  variant?: "inline" | "popup";
  className?: string;
}

export function Calendar({ value, onChange, range, onRangeChange, minDate, maxDate, variant = "inline", className }: CalendarProps) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(value?.getFullYear() ?? now.getFullYear());
  const [viewMonth, setViewMonth] = useState(value?.getMonth() ?? now.getMonth());
  const [open, setOpen] = useState(false);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDay(viewYear, viewMonth);
  const today = new Date(); today.setHours(0, 0, 0, 0);

  const isSelected = (d: Date) => value && d.toDateString() === value.toDateString();
  const isInRange = (d: Date) => range?.from && range?.to && d >= range.from && d <= range.to;
  const isRangeStart = (d: Date) => range?.from && d.toDateString() === range.from.toDateString();
  const isRangeEnd = (d: Date) => range?.to && d.toDateString() === range.to.toDateString();
  const isToday = (d: Date) => d.toDateString() === today.toDateString();
  const isDisabled = (d: Date) => (minDate && d < minDate) || (maxDate && d > maxDate);

  const handleClick = (day: number) => {
    const d = new Date(viewYear, viewMonth, day); d.setHours(0, 0, 0, 0);
    if (isDisabled(d)) return;
    if (onRangeChange) {
      if (!range?.from || range.to) { onRangeChange({ from: d, to: undefined }); }
      else if (d < range.from) { onRangeChange({ from: d, to: range.from }); }
      else { onRangeChange({ from: range.from, to: d }); }
    } else {
      onChange?.(d);
      if (variant === "popup") setOpen(false);
    }
  };

  const grid = (
    <div className={cn("p-3 font-{{fontSans}}", className)}>
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => { if (viewMonth === 0) { setViewYear(viewYear - 1); setViewMonth(11); } else setViewMonth(viewMonth - 1); }}
          className="p-1.5 rounded-{{radiusButton}} hover:bg-bg-hover text-text-secondary transition-colors"><ChevronLeft size={14} /></button>
        <span className="text-[14px] font-medium text-text-primary">{viewYear}年 {MONTHS[viewMonth]}</span>
        <button onClick={() => { if (viewMonth === 11) { setViewYear(viewYear + 1); setViewMonth(0); } else setViewMonth(viewMonth + 1); }}
          className="p-1.5 rounded-{{radiusButton}} hover:bg-bg-hover text-text-secondary transition-colors"><ChevronRight size={14} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((d) => (
          <div key={d} className="text-center text-[11px] text-text-tertiary font-medium py-1">{d}</div>
        ))}
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1; const d = new Date(viewYear, viewMonth, day);
          return (
            <button
              key={day}
              disabled={isDisabled(d)}
              onClick={() => handleClick(day)}
              className={cn(
                "h-9 rounded-{{radiusButton}} text-[13px] font-medium transition-colors duration-{{hoverDuration}}",
                isSelected(d) && "bg-{{primaryColor}} text-white",
                isInRange(d) && !isSelected(d) && "bg-{{primaryColor}}/10 text-{{primaryColor}}",
                isRangeStart(d) && "rounded-r-none",
                isRangeEnd(d) && "rounded-l-none",
                isToday(d) && !isSelected(d) && "border border-{{primaryColor}} text-{{primaryColor}}",
                !isSelected(d) && !isInRange(d) && !isToday(d) && "text-text-secondary hover:bg-bg-hover",
                isDisabled(d) && "opacity-20 cursor-not-allowed hover:bg-transparent"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );

  if (variant === "popup") {
    return (
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "flex items-center gap-2 rounded-{{radiusInput}} border border-border bg-{{bgCard}} px-3 py-2.5 text-[14px] text-text-primary hover:border-{{primaryColor}} transition-colors duration-{{hoverDuration}}",
            open && "border-{{primaryColor}} ring-2 ring-{{primaryColor}}/15"
          )}
        >
          <CalendarIcon size={14} className="text-text-tertiary" />
          {value ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}` : "选择日期"}
        </button>
        {open && (
          <div className="absolute z-20 mt-1 rounded-{{radiusCard}} border border-border bg-{{bgCard}} shadow-lg">
            {grid}
          </div>
        )}
      </div>
    );
  }

  return <div className={cn("rounded-{{radiusCard}} border border-border bg-{{bgCard}}", className)}>{grid}</div>;
}
