#!/usr/bin/env node
/**
 * design-system-factory — Claude Code Skill 安装器
 *
 * 用法:
 *   npx design-system-factory              # 安装全部 skill 到 ~/.claude/skills/
 *   npx design-system-factory --templates  # 仅复制设计模板到当前项目
 *   npx design-system-factory --preview    # 仅启动预览 (Vite dev server)
 *   npx design-system-factory --dir <path> # 指定安装目录
 */

import { cpSync, mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
import { homedir } from "node:os";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const SKILLS_DIR = join(homedir(), ".claude", "skills");

const args = process.argv.slice(2);
const onlyTemplates = args.includes("--templates");
const onlyPreview = args.includes("--preview");
const dirIndex = args.indexOf("--dir");
const targetDir = dirIndex >= 0 ? args[dirIndex + 1] : process.cwd();

// ── Color helpers ──
const c = { reset: "\x1b[0m", green: "\x1b[32m", blue: "\x1b[34m", yellow: "\x1b[33m", dim: "\x1b[2m", bold: "\x1b[1m" };

function log(msg) { console.log(msg); }
function ok(msg) { console.log(`${c.green}✓${c.reset} ${msg}`); }
function info(msg) { console.log(`${c.blue}ℹ${c.reset} ${msg}`); }

// ── Main ──
function main() {
  log(`
${c.bold}${c.blue}  ╔══════════════════════════════════════╗${c.reset}
${c.bold}${c.blue}  ║   AI 原生设计系统工厂 v1.0          ║${c.reset}
${c.bold}${c.blue}  ║   /design-vibe → preview → lock     ║${c.reset}
${c.bold}${c.blue}  ╚══════════════════════════════════════╝${c.reset}
`);

  // --preview: 启动预览服务器
  if (onlyPreview) {
    const previewDir = join(ROOT, "preview");
    if (!existsSync(join(previewDir, "node_modules"))) {
      info("首次运行，安装预览项目依赖...");
      execSync("npm install", { cwd: previewDir, stdio: "inherit" });
    }
    info("启动预览服务器 → http://localhost:65000");
    execSync("npx vite --port 65000 --host", { cwd: previewDir, stdio: "inherit" });
    return;
  }

  // --templates: 仅复制设计模板
  if (onlyTemplates) {
    copyTemplates(targetDir);
    return;
  }

  // 默认: 安装全部 skill + 模板
  installSkills();
  copyTemplates(targetDir);
  installPreview();

  log(`
${c.bold}${c.green}  ✅ 安装完成！${c.reset}

${c.bold}  下一步:${c.reset}
  1. 在 Claude Code 中运行 ${c.yellow}/design-vibe${c.reset} 开始设计访谈
  2. 或直接运行 ${c.yellow}/design-preview${c.reset} 启动预览
  3. 确认后运行 ${c.yellow}/design-lock${c.reset} 锁定设计系统

${c.dim}  模板已安装到: ${targetDir}/design-templates/${c.reset}
${c.dim}  预览项目已安装到: /tmp/design-preview/${c.reset}
  `);
}

// ── 安装 Skills ──
function installSkills() {
  if (!existsSync(SKILLS_DIR)) mkdirSync(SKILLS_DIR, { recursive: true });

  const skills = ["design-vibe", "design-preview", "design-lock"];
  for (const name of skills) {
    const src = join(ROOT, "skills", name);
    const dest = join(SKILLS_DIR, name);
    cpSync(src, dest, { recursive: true });
    ok(`Skill 已安装: ${name}`);
  }
}

// ── 复制设计模板 ──
function copyTemplates(dir) {
  const src = join(ROOT, "design-templates");
  const dest = join(dir, "design-templates");

  if (existsSync(dest)) {
    info(`design-templates/ 已存在，跳过 (${dest})`);
    return;
  }

  cpSync(src, dest, { recursive: true });

  const files = execSync(`find ${dest} -type f | wc -l`, { encoding: "utf-8" }).trim();
  ok(`设计模板已复制: ${files} 个文件 → ${dest}`);
}

// ── 安装预览项目 ──
function installPreview() {
  const src = join(ROOT, "preview");
  const dest = join("/tmp", "design-preview");

  if (existsSync(dest)) {
    // 只更新 src/ 不覆盖 node_modules
    cpSync(join(src, "src"), join(dest, "src"), { recursive: true });
    cpSync(join(src, "package.json"), join(dest, "package.json"));
    cpSync(join(src, "tailwind.config.js"), join(dest, "tailwind.config.js"));
    cpSync(join(src, "vite.config.ts"), join(dest, "vite.config.ts"));
    cpSync(join(src, "postcss.config.js"), join(dest, "postcss.config.js"));
    cpSync(join(src, "index.html"), join(dest, "index.html"));
    ok("预览项目已更新: /tmp/design-preview/");
  } else {
    cpSync(src, dest, { recursive: true });
    ok("预览项目已安装: /tmp/design-preview/");
  }
}

main();
