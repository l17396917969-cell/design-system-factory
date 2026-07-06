// TrendChart · L7 业务组件 (Analytics)
// Recharts Area/Line 封装，Dashboard 核心图表
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}}

"use client";

import { ResponsiveContainer, AreaChart, Area, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

type ChartType = "area" | "line";
type DataPoint = Record<string, any>;

interface TrendChartProps {
  data: DataPoint[];
  dataKey: string;
  xKey?: string;
  type?: ChartType;
  color?: string;
  height?: number;
  showDots?: boolean;
  showGrid?: boolean;
  className?: string;
}

export function TrendChart({ data, dataKey, xKey = "name", type = "area", color, height = 250, showDots, showGrid, className }: TrendChartProps) {
  const c = color || "var(--brand-500)";
  const Chart = type === "area" ? AreaChart : LineChart;
  const Series = type === "area" ? Area : Line;

  return (
    <div className={cn("w-full font-{{fontSans}}", className)}>
      <ResponsiveContainer width="100%" height={height}>
        <Chart data={data}>
          {type === "area" && <defs><linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c} stopOpacity={0.25}/><stop offset="100%" stopColor={c} stopOpacity={0}/></linearGradient></defs>}
          <XAxis dataKey={xKey} tick={{fontSize:11,fill:"var(--text-tertiary)"}} axisLine={false} tickLine={false}/>
          <YAxis hide={!showGrid} tick={{fontSize:10,fill:"var(--text-tertiary)"}} axisLine={false} tickLine={false}/>
          <Series type="monotone" dataKey={dataKey} stroke={c} strokeWidth={2} fill={type==="area"?`url(#grad-${dataKey})`:"none"} dot={showDots?{r:3,fill:"white",stroke:c,strokeWidth:2}:false}/>
        </Chart>
      </ResponsiveContainer>
    </div>
  );
}
