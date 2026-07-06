// Slider · L5 基础组件
// Radix Slider wrapper. Variants: single / range
// Token: {{primaryColor}} {{hoverDuration}}

"use client";

import { cn } from "@/lib/utils";

interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showValue?: boolean;
  formatValue?: (v: number) => string;
  className?: string;
}

export function Slider({ value, onChange, min = 0, max = 100, step = 1, disabled, showValue, formatValue, className }: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className={cn("flex items-center gap-3", disabled && "opacity-40", className)}>
      <div className="relative flex-1 h-5 flex items-center">
        <div className="w-full h-1.5 rounded-full bg-bg-elevated">
          <div
            className="h-full rounded-full bg-{{primaryColor}} transition-all duration-{{hoverDuration}}"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          value={value}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
        />
        <div
          className="absolute w-4 h-4 rounded-full bg-white border-2 border-{{primaryColor}} shadow-sm pointer-events-none transition-all duration-{{hoverDuration}}"
          style={{ left: `calc(${pct}% - ${pct > 50 ? 16 : 0}px)` }}
        />
      </div>
      {showValue && (
        <span className="text-[12px] font-mono tabular-nums text-text-secondary min-w-[40px] text-right">
          {formatValue ? formatValue(value) : value}
        </span>
      )}
    </div>
  );
}

// ===== Range Slider (双滑块) =====
interface RangeSliderProps {
  value: [number, number];
  onChange: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
}

export function RangeSlider({ value, onChange, min = 0, max = 100, step = 1, disabled, className }: RangeSliderProps) {
  const pctL = ((value[0] - min) / (max - min)) * 100;
  const pctR = ((value[1] - min) / (max - min)) * 100;

  return (
    <div className={cn("relative h-5 flex items-center", disabled && "opacity-40", className)}>
      <div className="w-full h-1.5 rounded-full bg-bg-elevated">
        <div className="h-full rounded-full bg-{{primaryColor}} transition-all duration-{{hoverDuration}}" style={{ marginLeft: `${pctL}%`, width: `${pctR - pctL}%` }} />
      </div>
      <input type="range" value={value[0]} min={min} max={max} step={step} disabled={disabled}
        onChange={(e) => { const v = Number(e.target.value); if (v <= value[1]) onChange([v, value[1]]); }}
        className="absolute inset-0 w-full opacity-0 cursor-pointer pointer-events-auto" />
      <input type="range" value={value[1]} min={min} max={max} step={step} disabled={disabled}
        onChange={(e) => { const v = Number(e.target.value); if (v >= value[0]) onChange([value[0], v]); }}
        className="absolute inset-0 w-full opacity-0 cursor-pointer pointer-events-auto" />
    </div>
  );
}
