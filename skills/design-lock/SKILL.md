---
name: design-lock
description: >
  Lock the design system: read design-decisions.json + manifest.json,
  copy selected templates, replace tokens, generate DESIGN.md +
  tailwind.config.ts + CLAUDE.md + QA_CHECKLIST.md.
  Trigger when user says "锁定设计系统", "生成设计系统", "/design-lock",
  "design lock", or after /design-preview completes.
  This is Phase 3 of the design system workflow.
compatibility: Next.js 14+, Tailwind CSS, design-templates/ must exist
---

# Design Lock — 设计系统锁定与生成

<HARD-GATE>
This is the terminal skill of the design system workflow. After completion, update CLAUDE.md to Building mode. Do NOT invoke design-vibe or design-preview (those come before this). No further design skills are invoked — the project is now in Building phase.
</HARD-GATE>

## Checklist

You MUST create a task for each of these items and complete them in order:

1. **Read decisions** — from `localStorage` (design-preview output) or `docs/design/design-decisions.json`
2. **Read manifest.json** — determine which templates are selected
3. **Build copyList** — map template paths → target paths (L5 components, L7 domain, charts)
4. **Copy + Token replace** — copy all selected templates, replace `{{token}}` placeholders
5. **Generate DESIGN.md** — 8-section design constitution (colors/fonts/radius/motion/components/anti-patterns)
6. **Generate tailwind.config.ts** — from visual decisions (colors/spacing/radius/fonts/animation)
7. **Generate globals.css** — CSS custom properties + Tailwind directives
8. **🔴 Inject CLAUDE.md** — **THIS IS THE MOST CRITICAL STEP.** Copy `template/CLAUDE.md` to project root. This file contains:
   - "你有这些组件"清单 (with import code examples)
   - 🔴 Hard constraints (no raw colors, no rewriting components, no inventing new ones)
   - 🚫 Anti-patterns with ❌/✅ code comparison
   - 🔍 Pre-commit self-audit checklist
   - This is NOT a suggestion — it's an enforcement mechanism that prevents AI from drifting
9. **Generate QA_CHECKLIST.md** — component-specific checks
10. **Generate design-tokens.json** — W3C DTCG format
11. **Verify** — check all files exist, no unreplaced tokens remain
12. **Announce completion** — tell user: "设计系统已锁定。CLAUDE.md 已注入硬约束。每次 AI 打开项目时自动加载全部组件清单和反模式规则。开始开发吧。"

## CLAUDE.md 硬约束注入

`/design-lock` 必须产出 CLAUDE.md（不是可选）。这个文件是设计系统能否被 AI 遵守的**最关键防线**。

模板在 `template/CLAUDE.md`。复制到项目根后，Claude Code 每次新会话自动加载它——这是 AI 看到的第一样东西，比 DESIGN.md 更早进入上下文。

四大硬约束：
1. 禁止裸色值 (`#xxx`, `rgb()`, `hsl()`) → 用 tailwind.config.ts Token
2. 禁止自己重写已有组件 → 从 `components/ui/` import  
3. 禁止自己发明新组件 → 除非用户明确要求且清单中不存在
4. 禁止引入未声明的第三方 UI 库

附：import 代码示例、颜色 token 速查表、❌/✅ 反模式对比、提交前自检清单

## Process Flow

```
Read decisions.json + manifest.json
              ↓
        Build copyList
              ↓
   Copy templates + Replace {{tokens}}
              ↓
   Generate: DESIGN.md / tailwind.config.ts / globals.css / CLAUDE.md / QA_CHECKLIST.md
              ↓
   Verify all files
              ↓
   CLAUDE.md → Building mode (Phase 4)
```

**This is the terminal state of the design workflow.** After completion, the project enters Building phase. All future development follows DESIGN.md. No design skill is invoked after this.

## Prerequisites

Before running, ensure:
1. `docs/design/design-decisions.json` exists (from /design-preview, phase: "locked")
2. `design-templates/` directory exists with manifest.json

## What it does

1. Reads `design-decisions.json`
2. Reads `design-templates/manifest.json`
3. Builds a copy list: which templates → which target paths
4. Copies template files, replacing `{{token}}` with actual values from decisions
5. Generates 6 dynamic files: DESIGN.md, tailwind.config.ts, CLAUDE.md, QA_CHECKLIST.md, globals.css, design-tokens.json
6. Updates CLAUDE.md to Building mode

## Token Replacement Map

When copying template files, replace these placeholders with decisions.json values:

| Placeholder | decisions.json path |
|---|---|
| `{{primaryColor}}` | visual.primaryColor (Tailwind class, e.g. "brand-500") |
| `{{primaryColorHover}}` | visual.primaryColorHover (e.g. "brand-600") |
| `{{bgBase}}` | visual.bgBase (e.g. "bg-app") |
| `{{bgCard}}` | visual.bgCard (e.g. "bg-card") |
| `{{fontSans}}` | visual.fontSans (e.g. "font-sans") |
| `{{fontMono}}` | visual.fontMono (e.g. "font-mono") |
| `{{radiusInput}}` | visual.radiusInput (e.g. "rounded-input") |
| `{{radiusButton}}` | visual.radiusButton (e.g. "rounded-button") |
| `{{radiusCard}}` | visual.radiusCard (e.g. "rounded-card") |
| `{{radiusSheet}}` | visual.radiusSheet (e.g. "rounded-sheet") |
| `{{hoverDuration}}` | motion.hoverDuration (e.g. "150") |

## Output Structure

```
project/
├── DESIGN.md
├── design-tokens.json
├── tailwind.config.ts          ← generated (not copy)
├── CLAUDE.md                   ← updated to Building mode
├── QA_CHECKLIST.md
├── components/
│   ├── ui/                     ← L5 selected, token-replaced
│   ├── ai-native/              ← L6 selected paradigms
│   └── domain/                 ← L7 selected domain
├── layouts/                    ← L8 selected
├── lib/
│   ├── motion-tokens.ts        ← L9 selected tier
│   └── utils.ts                ← cn() helper
└── app/
    └── globals.css             ← generated (not copy)
```

## Key Rules

- Only copy templates where `selected: true` in manifest.json
- Replace ALL {{token}} placeholders in every copied file
- DESIGN.md structure is fixed (8 sections) but content from decisions
- CLAUDE.md Phase is set to "Building" (Phase 4)
- QA_CHECKLIST.md includes checks for ALL selected L5/L6/L7 components
- Do NOT delete existing files outside the design system (leave app/ pages, etc.)
- If a target file already exists, BACK IT UP to .backup/ first
