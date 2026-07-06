#!/usr/bin/env npx tsx
/**
 * /design-preview 启动前自动配置
 * 用法: npx tsx scripts/configure.ts <decisions.json> <tailwind.config.js>
 * 读取 decisions.json，覆盖 tailwind.config.js 中的颜色/字体/圆角
 */

import * as fs from "fs";

const [, , decisionsPath, tailwindPath] = process.argv;

if (!decisionsPath || !tailwindPath) {
  console.error("用法: npx tsx configure.ts <decisions.json> <tailwind.config.js>");
  process.exit(1);
}

const decisions = JSON.parse(fs.readFileSync(decisionsPath, "utf-8"));
const visual = decisions.visual || {};
const colorHex = visual.primaryColor || "#F97316";

let config = fs.readFileSync(tailwindPath, "utf-8");

// Replace brand color in Tailwind config
config = config.replace(/"#F97316"/g, `"${colorHex}"`);
config = config.replace(/"#EA580C"/g, `"${colorHex}dd"`);
config = config.replace(/"#FFF7ED"/g, shade(colorHex, 0.95));
config = config.replace(/"#FFEDD5"/g, shade(colorHex, 0.85));

// Replace font
if (visual.fontSans && visual.fontSans !== "Inter") {
  config = config.replace(/"Inter"/g, `"${visual.fontSans}"`);
}

fs.writeFileSync(tailwindPath, config);
console.log(`✅ Tailwind config updated with color ${colorHex}`);

function shade(hex: string, factor: number): string {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  const blend = (c: number) => Math.round(c + (255 - c) * factor);
  return `#${blend(r).toString(16).padStart(2,"0")}${blend(g).toString(16).padStart(2,"0")}${blend(b).toString(16).padStart(2,"0")}`;
}
