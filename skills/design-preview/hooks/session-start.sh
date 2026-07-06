#!/usr/bin/env bash
# SessionStart hook — 自动检测设计系统 Phase 并注入上下文
# 灵感来自 Superpowers 的 session-start hook

set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(pwd)"

# Check Phase
DECISIONS_EXIST=false
DESIGN_EXIST=false

if [ -f "$PROJECT_ROOT/docs/design/design-decisions.json" ]; then
  DECISIONS_EXIST=true
fi
if [ -f "$PROJECT_ROOT/docs/design/DESIGN.md" ]; then
  DESIGN_EXIST=true
fi

# Build context injection
if $DESIGN_EXIST; then
  PHASE_MSG="**Current Phase: Building (设计系统已锁定)**

本项目有完整设计系统。开发前先读 docs/design/DESIGN.md。
所有 UI 组件从 components/ui/ import，不要自己写。
所有颜色引用 tailwind.config.ts Token，禁止裸色值。
CLAUDE.md 中有完整组件清单和反模式规则。"
elif $DECISIONS_EXIST; then
  PHASE_MSG="**Current Phase: Preview Complete (预览已确认)**

设计决策已锁定在 docs/design/design-decisions.json。
下一步: 运行 /design-lock 生成完整设计系统文件。"
else
  PHASE_MSG="**Current Phase: Pre-Design (尚未建立设计系统)**

本项目尚无设计系统。在开始前端开发前，运行 /design-vibe 建立设计规范。
流程: /design-vibe → /design-preview → /design-lock"
fi

# Output as Claude Code hook format (additionalContext)
printf '{"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": "%s"}}\n' "$PHASE_MSG"

exit 0
