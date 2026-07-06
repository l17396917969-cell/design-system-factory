#!/usr/bin/env npx tsx
/**
 * /design-lock 核心脚本：Token 替换 + 模板复制
 * 用法: npx tsx scripts/apply-tokens.ts <decisions.json路径> <模板目录> <目标项目目录>
 */

import * as fs from "fs";
import * as path from "path";

const [,, decisionsPath, templatesDir, targetDir] = process.argv;

if (!decisionsPath || !templatesDir || !targetDir) {
  console.error("用法: npx tsx apply-tokens.ts <decisions.json> <templates/> <project/>");
  process.exit(1);
}

// 1. Load decisions
const decisions = JSON.parse(fs.readFileSync(decisionsPath, "utf-8"));
const visual = decisions.visual || {};

// 2. Token map (decisions.json fields → template placeholders)
const tokenMap: Record<string, string> = {
  "{{primaryColor}}": "brand-500",
  "{{primaryColorHover}}": "brand-600",
  "{{bgBase}}": "bg-app",
  "{{bgCard}}": "bg-card",
  "{{fontSans}}": "font-sans",
  "{{fontMono}}": "font-mono",
  "{{radiusInput}}": "rounded-input",
  "{{radiusButton}}": "rounded-button",
  "{{radiusCard}}": "rounded-card",
  "{{radiusSheet}}": "rounded-sheet",
  "{{hoverDuration}}": decisions.motion?.hoverDuration || "200",
};

// 3. Copy and replace
function walkAndReplace(src: string, dest: string) {
  if (fs.statSync(src).isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      walkAndReplace(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    let content = fs.readFileSync(src, "utf-8");
    for (const [placeholder, value] of Object.entries(tokenMap)) {
      content = content.replaceAll(placeholder, value);
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content);
    console.log(`  ✓ ${path.relative(targetDir, dest)}`);
  }
}

console.log(`\n🔒 Design Lock — Token 替换中...\n`);
console.log(`  源: ${templatesDir}`);
console.log(`  目标: ${targetDir}\n`);

walkAndReplace(templatesDir, targetDir);

console.log(`\n✅ 完成。所有模板已复制并替换 Token。`);
