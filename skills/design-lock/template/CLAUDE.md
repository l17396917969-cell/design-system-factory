# CLAUDE.md

## ⚠️ 设计系统已锁定

本项目使用完整设计系统。**禁止**在此项目中使用任何未在下文"已有组件"清单中列出的 UI 组件。
所有样式引用 `tailwind.config.ts` 中的 Token。所有组件从 `components/ui/` import。

## 🔴 硬约束（违反 = 重做）

1. **禁止在 className 中使用裸色值** (`#xxx`, `rgb()`, `hsl()`) → 用 tailwind.config.ts Token
2. **禁止自己重写已有的组件** → 从 `components/ui/` import
3. **禁止自己发明新的 UI 组件** → 除非用户明确要求且確認组件清单中不存在
4. **禁止引入 DESIGN.md 未声明的第三方 UI 库**
5. **禁止在 className 中硬编码尺寸** (`w-[327px]`, `h-[58px]`) → 用 spacing scale token
6. **所有动画参数引用 `lib/motion-tokens.ts`** → 禁止自己写 magic number

## ✅ 你有这些组件（import not rewrite）

### 基础 UI (`components/ui/`)
```tsx
import { Button } from "@/components/ui/button";        // variant: primary|secondary|ghost|danger|outline · size: xs|sm|md|lg
import { Input } from "@/components/ui/input";            // type: text|email|password|number|search · states: normal|error|disabled
import { Card, CardHeader, CardTitle, CardBody, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";            // variant: neutral|brand|success|warning|danger|info · type: filled|outline|dot
import { Table } from "@/components/ui/table";            // striped|hover|sticky-header|loading|empty|error
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Sheet } from "@/components/ui/sheet";            // position: left|right|top|bottom
import { Tabs } from "@/components/ui/tabs";              // variant: underline|pills|enclosed
import { DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { Tooltip } from "@/components/ui/tooltip";        // side: top|right|bottom|left
import { Toast, Toaster } from "@/components/ui/toast";
import { Progress } from "@/components/ui/progress";      // variant: linear|circular
import { Skeleton } from "@/components/ui/skeleton";      // variant: text|card|avatar|table-row|paragraph
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Command } from "@/components/ui/command";
import { Calendar } from "@/components/ui/calendar";      // variant: inline|popup · mode: single|range
import { FileUpload } from "@/components/ui/file-upload";
import { Select } from "@/components/ui/select";          // variant: native|combobox · searchable|clearable
import { Slider, RangeSlider } from "@/components/ui/slider";
```

### 业务组件 (`components/domain/`)
```tsx
import { StatCard } from "@/components/domain/stat-card";
import { DataTable } from "@/components/domain/data-table";
import { EmptyState } from "@/components/domain/empty-state";
import { ErrorBoundary } from "@/components/domain/error-boundary";
```

### 图表组件 (`components/charts/`)
```tsx
import { TrendChart } from "@/components/charts/trend-chart";    // Recharts Area/Line
import { BarChart } from "@/components/charts/bar-chart";        // Recharts Bar
import { PieChart } from "@/components/charts/pie-chart";        // Recharts Pie/Donut
import { Sparkline } from "@/components/charts/sparkline";       // SVG 迷你趋势
```

### 布局 (`layouts/`)
```tsx
import { HeaderContent } from "@/layouts/header-content";
import { SidebarContent } from "@/layouts/sidebar-content";
import { ThreeColumn } from "@/layouts/three-column";
```

## 🎨 颜色 Token (tailwind.config.ts)

所有 className 中的颜色必须来自以下 token：
```
bg-app bg-card bg-elevated bg-hover
text-primary text-secondary text-tertiary
border border-strong
brand-50 brand-100 ... brand-500 ... brand-900
success warning danger
```

## 📐 间距/圆角

```
rounded-input(4px) rounded-button(6px) rounded-card(8px) rounded-sheet(12px)
spacing: 4 8 12 16 24 32 48 64
```

## ✨ 动效

所有动画参数引用 `lib/motion-tokens.ts`：
```tsx
import { motionTokens } from "@/lib/motion-tokens";
// hover: transition-colors duration-{motionTokens.duration.fast}
// entrance: Framer Motion spring(stiffness={motionTokens.spring.stiffness}, damping={motionTokens.spring.damping})
```

## 🚫 反模式（具体禁止代码示例）

```tsx
// ❌ 禁止：裸色值
<button className="bg-[#3B82F6] text-white">
// ✅ 正确
<Button variant="primary">

// ❌ 禁止：自己写按钮
<button className="px-4 py-2 rounded bg-brand-500 text-white">Submit</button>
// ✅ 正确
<Button variant="primary" size="md">Submit</Button>

// ❌ 禁止：自己写卡片
<div className="rounded-card border border-border bg-bg-card p-4">
// ✅ 正确
<Card><CardBody>Content</CardBody></Card>

// ❌ 禁止：自己写布局
<div className="flex h-full"><aside className="w-64">...</aside><main>...</main></div>
// ✅ 正确
<SidebarContent sidebar={...}>...</SidebarContent>

// ❌ 禁止：动画 magic number
<motion.div transition={{duration:0.3}}>
// ✅ 正确
<motion.div transition={{duration: motionTokens.entranceDuration / 1000}}>
```

## 🔍 提交前自检

每个开发任务完成后逐条检查：
- [ ] 全局搜索 `#` → 0 个裸色值（注释除外）
- [ ] 全局搜索 `rgb(` `hsl(` → 0 个
- [ ] 没有自己写 Button/Card/Input/Table 等已有组件
- [ ] 所有 import 来自 `@/components/ui/` 或 `@/components/domain/`
- [ ] 没有引入未声明的第三方 UI 库
- [ ] 动效参数来自 `lib/motion-tokens.ts`
- [ ] 暗色模式下所有文字可读
