---
name: design-preview
description: >
  Start an interactive design preview with real React components. Users adjust
  colors (HSL sliders), fonts, 15+ button variants, ALL 20 L5 components with
  8 variants each, 7 chart types with 4 variants each, 12 motion categories
  with 10 AI-specific animation patterns. Writes decisions to localStorage.
  Trigger when user says "预览设计", "design preview", "/design-preview".
  Phase 2 of design system workflow.
---

# Design Preview — 交互式设计预览

## Quick Start

```bash
cp -r template/ /tmp/design-preview/ && cd /tmp/design-preview && npm install && npx vite --port 65000
```

## 7 个 Tab

| Tab | 内容 |
|---|---|
| 🎨 颜色 | HSL 三滑块 + hex 输入 + 预设快速切换 + 7 种组件实时预览 |
| 🔤 字体 | 字体家族下拉 + 字号滑块 + 字重 + 行高 + 实时对比 |
| ⭕ 按钮 | 左侧 15 变体列表(勾选=选入系统) + 7 圆角 + 4 尺寸 + Normal/Hover/Disabled/Loading |
| 🧩 组件 | 左侧 20 种 L5 组件 + 右侧 4 变体选择 + 参数调节区 |
| ✨ 动效 | 12 分类动画(多选)+ AI 特含 10 种 Agent 模式(streaming/tool call/thinking/widget/HITL) |
| 📊 业务 | 7 种图表(StatCard/Sparkline/Bar/Line/Area/Pie/Dashboard)×4 变体 |

## 决策固化

- 所有选择实时保存到 React state
- 点击最后的"确认全部·锁定设计"按钮 → 写入 `localStorage` + 提醒用户运行 `/design-lock`
- 再次打开预览页时从 localStorage 恢复上次决策

## 技术栈

Vite + React 18 + TypeScript + Tailwind CSS v3 + Framer Motion + Recharts + Lucide React

所有 20 个 L5 组件来自 `design-templates/L5-base/` 的代码(token 已替换)

## Checklist

1. **Copy template** — `cp -r template/ /tmp/design-preview/ && cd /tmp/design-preview && npm install && npx vite --port 65000`
2. **Guide user through 7 tabs** — colors → typography → buttons → components → motion → business → confirm
3. **User clicks "确认全部·锁定设计"** → decisions saved to `localStorage`
4. **Update CLAUDE.md** — set Phase to "preview-done":
```markdown
# CLAUDE.md
- `docs/design/design-decisions.json` 存在 → 设计方向已确定
- 预览已确认 → 决策已写入 localStorage → 运行 `/design-lock`
```
5. **Handoff** — invoke design-lock skill

## Decision Recovery

On startup, preview reads `localStorage.getItem("design-decisions")` to restore previous selections.

## Handoff

用户确认后 → invoke design-lock skill
