# 🎨 Design System Factory

**AI 原生设计系统工厂** — Claude Code 三阶段 Skill 流水线，为 vibe coding 项目建立完整的前端设计宪法。

```
/design-vibe  →  /design-preview  →  /design-lock
  (访谈决策)       (可视化确认)        (生成代码)
```

## Why

AI 写前端最大的问题不是"写得不好"，而是**每次从零发明**。按钮自己写、颜色随手写、布局随便来。3 个回合后 DESIGN.md 早忘了。

本 Skill 套件让 AI 在写第一行代码之前，先建立一个不可忽视的设计系统：

- **/design-vibe** — 5 轮交互式访谈，确定视觉方向、组件需求、AI 范式
- **/design-preview** — 启动本地预览服务器，用户看到真实渲染的组件后确认
- **/design-lock** — 生成 DESIGN.md + tailwind.config.ts + 全部组件代码 + CLAUDE.md 硬约束

之后 Claude Code 每次打开项目，CLAUDE.md 自动加载组件清单和禁止规则——import 组件而不是重写。

## Quick Start

```bash
# 一键安装到 Claude Code
npx design-system-factory

# 然后打开任意项目，在 Claude Code 中运行:
/design-vibe
```

**前置依赖**: Claude Code CLI · Node.js 18+ · 项目中需要 Tailwind CSS v3

## What's Included

### L5 基础组件 (20 个)
Button · Input · Select · Card · Badge · Table · Dialog · Sheet · Tabs · Dropdown · Tooltip · Avatar · Progress · Skeleton · Toast · Command · Checkbox · Switch · Calendar · FileUpload · Slider

每个组件 = 1 个 `.tsx` 文件，带全部变体、状态、尺寸，使用 `{{token}}` 占位符，安装时按设计决策替换。

### L6 AI 交互范式 (8 套)
| 范式 | 成熟度 | 说明 |
|---|---|---|
| 1-inline-chat | ✅ 已验证 | AI 对话流式渲染 + 工具调用卡片 |
| 2-artifact-panel | ✅ 已验证 | 右侧面板 + 版本切换 |
| 3-notebook-cell | ✅ 已验证 | SQL/Python/Markdown 可执行单元格 |
| 4-canvas-whiteboard | 🔶 新兴 | 自由拖拽卡片白板 |
| 5-command-driven | ✅ 已验证 | ⌘K 命令面板 + AI 搜索结果 |
| 6-agent-board | 🔶 新兴 | Agent 任务清单 + 进度树 |
| 7-widget-canvas | 🔶 新兴 | 16 种结构化 Widget 画布 |
| 8-micro-app | 🔶 新兴 | iframe 沙箱微应用 + 工具栏 |

### L7 领域业务组件 (5 领域)
- **supply-chain** — SupplierCard · ShipmentTracker · InventoryMatrix
- **project-mgmt** — KanbanBoard · GanttChart · TaskCard · CalendarView
- **crm** — ContactCard · DealPipeline · ActivityFeed
- **analytics** — StatCard · TrendChart · FilterBar · DashboardGrid
- **general** — DataTable · EmptyState · ErrorBoundary · ConfirmDialog

### L8 布局 (3 套)
Header+Content · Sidebar+Content · Three-Column

### L9 动效 (5 档)
none · minimal(150ms) · subtle(250ms) · rich(400ms) · full-system

## Architecture

```
design-system-factory/
├── skills/                    # Claude Code Skill 文件
│   ├── design-vibe/SKILL.md   # 5 轮 AskUserQuestion 访谈
│   ├── design-preview/        # Vite + React 预览服务器
│   │   ├── SKILL.md
│   │   ├── hooks/session-start.sh
│   │   └── scripts/configure.ts
│   └── design-lock/           # 生成 DESIGN.md + 组件代码
│       ├── SKILL.md
│       ├── template/CLAUDE.md  # 硬约束模板
│       └── scripts/apply-tokens.ts
│
├── design-templates/          # 预制组件库 ({{token}} 占位)
│   ├── manifest.json          # 组件注册表
│   ├── L5-base/               # 20 基础组件
│   ├── L6-ai-paradigms/       # 8 AI 范式
│   ├── L7-domain/             # 5 领域模板
│   ├── L8-layouts/            # 3 页面布局
│   └── L9-motion/             # 5 动效配置
│
├── preview/                   # 预览项目 (Vite + React + Tailwind)
│   └── src/
│       ├── App.tsx            # 6 tab 预览页
│       ├── ButtonsTab.tsx     # 按钮 15 变体选择器
│       ├── CompTab.tsx        # 20 组件 × 8 变体
│       ├── MotionTab.tsx      # 12 类别 24 动画
│       └── components/ui/     # 真实 L5 组件渲染
│
├── evals/evals.json           # 16 个自动化测试用例
└── bin/install.js             # npx 一键安装器
```

## How It Works

### Phase 1: `/design-vibe` — 设计访谈

```
用户: "我要做一个供应链管理系统"
  ↓
Round 1: 行业确认 → 推断组件需求
Round 2: 视觉风格 → Linear 暗色 / Notion 暖白 / Stripe 明亮
Round 3: 密度 & 圆角 → 紧凑专业 / 舒适留白
Round 4: 组件选择 → 哪些 L5/L6/L7 组件需要
Round 5: 页面 & 动效 → 布局模式 + 动画档位
  ↓
输出: docs/design/design-decisions.json
```

### Phase 2: `/design-preview` — 可视化确认

启动本地 Vite 服务器 `http://localhost:65000`，6 个 Tab：

| Tab | 内容 |
|---|---|
| 颜色 | HSL 滑块调主色，实时预览按钮/Badge/卡片/状态色 |
| 字体 | Inter / IBM Plex / Geist 切换 + 字号/字重/行高 |
| 按钮 | 15 种风格 × 圆角 × 尺寸矩阵，五态渲染 |
| 组件 | 20 基础组件 × 8 变体 = 160 个真实预览 |
| 动效 | 12 类动画 × 24 种效果，含 10 种 AI 特有动画 |
| 业务 | 7 图表 + 8 AI 范式 + 6 业务组件预览 |

用户确认后下载 `design-decisions.json`，放到 `docs/design/` 目录。

### Phase 3: `/design-lock` — 锁定生成

读取 decisions.json，执行 4 步：
1. **Token 替换** — 模板中 `{{primaryColor}}` → 实际值
2. **复制组件** — 仅复制选中的 L5/L6/L7/L8/L9
3. **生成配置** — DESIGN.md + tailwind.config.ts + globals.css
4. **注入约束** — CLAUDE.md 写入组件清单 + 反模式规则 + 自检清单

## Design Decisions Schema

```typescript
interface DesignDecisions {
  project: { name: string; industry: string };
  visual: {
    primaryColor: string;    // "#F97316"
    bgBase: string;          // "#FFFFFF"
    bgCard: string;          // "#F9F9F8"
    fontSans: string;        // "Inter"
    fontMono: string;        // "JetBrains Mono"
    radiusButton: string;    // "6px"
    radiusCard: string;      // "8px"
    density: "compact" | "comfortable";
    style: "linear-dark" | "notion-warm" | "stripe-bright";
  };
  selectedComponents: {
    L5: string[];    // ["button","input","card",...]
    L6: string[];    // ["1-inline-chat","7-widget-canvas"]
    L7: string[];    // ["supply-chain","crm"]
    L8: string[];    // ["header-content","sidebar-content"]
    L9: string;      // "subtle"
  };
  pages: Array<{ name: string; layout: string }>;
  motion: {
    tier: string;
    hoverDuration: string;
    entranceDuration: string;
  };
}
```

## CLAUDE.md Hard Constraints

`/design-lock` 生成的 CLAUDE.md 包含：

- ✅ 完整组件清单（import 引用）
- ❌ 反模式代码示例 (❌ 裸写 button / ✅ import Button)
- 📋 提交前自检清单
- 🎨 Tailwind Token 速查表
- ✨ 动效 Token 速查表

## Eval Coverage

16 个测试用例覆盖：

- `/design-vibe` 访谈流程完整性 & 行业推断
- `/design-preview` 服务器启动 & tab 渲染 & 下载功能
- `/design-lock` 文件生成 & token 替换 & 硬约束注入
- SessionStart hook 状态注入
- 完整三阶段集成测试

## Customization

### 添加新组件

1. 在 `design-templates/L5-base/` 创建 `new-component.tsx`
2. 使用 `{{primaryColor}}` 等 token 占位符
3. 更新 `manifest.json` 注册
4. 在 `preview/src/CompTab.tsx` 添加预览渲染

### 添加新 AI 范式

1. 在 `design-templates/L6-ai-paradigms/` 创建新目录
2. 添加组件 `.tsx` 文件
3. 更新 `manifest.json` 和 preview

## License

MIT
