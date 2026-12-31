#!/usr/bin/env node
/**
 * reims-ui-skill · 样式规范检查（零依赖，Node 18+）
 *
 * 把 SKILL.md 里"只能用令牌"的红线变成可执行门禁，检查 styles/ 下全部 CSS：
 *   1. font-size 不允许写裸 px 值（必须用 --fs-* 令牌）
 *   2. font-weight 不允许写裸数字（必须用 --fw-regular / --fw-medium / --fw-strong）
 *   3. color / background(-color) / border(-color) 等颜色属性不允许写字面量
 *      （#hex、rgb()/rgba()/hsl()/hsla()）；确需平台固定值的行，在行尾加注释
 *      `lint-ok: 原因` 豁免
 *   4. 组件里不允许 !important（仅 reims-tokens.css 的减少动效/失焦暂停可例外）
 *   5. 所有 var(--x) 必须在 reims-tokens.css 里有定义（防止拼错令牌名）
 *
 * reims-tokens.css 是令牌定义文件，规则 1–4 不对它生效。
 * 用法：node scripts/lint-css.mjs   （或 npm run lint）
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STYLES = join(ROOT, 'styles');
const TOKENS_FILE = 'reims-tokens.css';

const COLOR_PROPS = new Set([
  'color', 'background', 'background-color', 'border-color',
  'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
  'border-block-color', 'border-inline-color', 'outline-color', 'fill', 'stroke',
  'caret-color', 'text-decoration-color', 'accent-color',
]);
const LITERAL_COLOR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\s*\(/;
const RAW_PX = /(^|[\s,(])\d*\.?\d+px\b/;
const RAW_WEIGHT = /^\d{3}$/;

function stripComments(css) {
  // 把注释替换成等长空白并保留换行，保证行号不变
  return css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
}

function lineOf(text, index) {
  let n = 1;
  for (let i = 0; i < index; i++) if (text.charCodeAt(i) === 10) n++;
  return n;
}

const files = readdirSync(STYLES).filter((f) => f.endsWith('.css')).sort();
const tokensRaw = readFileSync(join(STYLES, TOKENS_FILE), 'utf8');
const definedTokens = new Set(
  [...stripComments(tokensRaw).matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map((m) => m[1])
);

let errors = 0;
const report = (file, line, msg) => {
  errors++;
  console.log(`  ${file}:${line}  ${msg}`);
};

for (const file of files) {
  const isTokens = file === TOKENS_FILE;
  const raw = readFileSync(join(STYLES, file), 'utf8');
  const css = stripComments(raw);
  const rawLines = raw.split('\n');
  if (!isTokens) {
    for (const m of css.matchAll(/!important\b/g)) {
      const ln = lineOf(css, m.index);
      report(file, ln, '组件样式里不允许 !important（放进 @layer reims 后宿主样式天然可覆盖）');
    }
  }
  // 逐个声明扫描：prop: value; 或 prop: value} （值允许带引号的字符串，遇到 ; } { 结束）
  for (const m of css.matchAll(/([a-zA-Z-]+)\s*:\s*((?:[^;{}"']|"[^"]*"|'[^']*')+?)\s*(?=[;}])/g)) {
    const prop = m[1].toLowerCase();
    const value = m[2].trim();
    const ln = lineOf(css, m.index);
    const exempt = (rawLines[ln - 1] || '').includes('lint-ok:');

    // 5. 令牌引用必须已定义（含令牌文件本身）
    for (const v of value.matchAll(/var\(\s*(--[a-zA-Z0-9-]+)/g)) {
      if (!definedTokens.has(v[1])) report(file, ln, `引用了未定义的令牌 ${v[1]}`);
    }
    if (isTokens || exempt) continue;

    // 1. 字号
    if (prop === 'font-size' && RAW_PX.test(value)) {
      report(file, ln, `字号不能写裸 px（${value}），请使用 --fs-* 令牌`);
    }
    // 2. 字重
    if (prop === 'font-weight' && RAW_WEIGHT.test(value)) {
      report(file, ln, `字重不能写裸数字（${value}），请使用 --fw-regular / --fw-medium / --fw-strong`);
    }
    // 3. 颜色字面量
    if (COLOR_PROPS.has(prop) && LITERAL_COLOR.test(value)) {
      report(file, ln, `颜色属性 ${prop} 不能写字面量（${value}），请使用语义令牌${value.includes('transparent') ? '' : ''}`);
    }
  }
}

console.log(`\n检查了 styles/ 下 ${files.length} 个文件，共 ${errors} 处违规。`);
if (errors) {
  console.log('提示：确有平台固定值的行，可在行尾加注释 `/* lint-ok: 原因 */` 豁免。');
  process.exit(1);
}
console.log('样式规范检查通过。');
