---
name: design-vibe
description: >
  Multi-round interactive design interview using visual choice cards.
  Uses AskUserQuestion to present 3-4 options per round with previews.
  Guides user through visual style, colors, fonts, density, components,
  AI paradigms, layouts, and motion. Outputs design-decisions.json.
  Trigger when user says "设计系统", "design system", "/design-vibe",
  "design vibe", "开始设计", "建立设计规范".
compatibility: No dependencies. Works with any project.
---

# Design Vibe — 交互式设计方向访谈

<HARD-GATE>
Do NOT invoke any implementation skill, write any code, or take any implementation action until all 5 rounds are complete AND design-decisions.json is written (phase: "complete"). The ONLY skill you invoke after this one is design-preview.
</HARD-GATE>

## Checklist

Complete in order. Each round = ONE AskUserQuestion call.

1. **Round 1: Product Type** — understand the product category
2. **Round 2: Visual Style** — determine style direction + color + font
3. **Round 3: Density & Radius** — determine spacing and roundness
4. **Round 4: Components & AI Paradigms** — select L5/L6/L7 components
5. **Round 5: Pages, Layout & Motion** — map pages + choose motion tier
6. **Write design-decisions.json** — save to `docs/design/design-decisions.json` (create dir if needed)
7. **Write CLAUDE.md** — set Phase to "vibe-complete":
```markdown
# CLAUDE.md
本项目使用设计系统驱动开发。状态文件在 `docs/design/` 目录。
- `docs/design/design-decisions.json` 存在 → 设计方向已确定 → 运行 `/design-preview`
- `docs/design/DESIGN.md` 存在 → 设计系统已锁定 → 按 DESIGN.md 开发
```
8. **Handoff** — invoke design-preview skill

## Process Flow

```
Round 1 (Product) → Round 2 (Style) → Round 3 (Density) → Round 4 (Components) → Round 5 (Layout)
                                                                                          ↓
                                                                              Write decisions.json
                                                                                          ↓
                                                                              Invoke design-preview
```

**The terminal state is invoking design-preview.** Do NOT invoke design-lock or any implementation skill.

## Anti-patterns

- Do NOT ask open-ended questions — always present 3-4 concrete options
- Do NOT ask about code, API, database, backend
- Do NOT skip rounds — complete all 5
- Do NOT use AskUserQuestion for multiSelect unless the choice is naturally multi-select (e.g., components)
- Use `preview` field for any visual choice (colors, fonts, styles) to show real renderings

## Decision tracking

After each round, mentally update the cumulative decisions. After Round 5, write the complete `design-decisions.json` to project root and update CLAUDE.md.
