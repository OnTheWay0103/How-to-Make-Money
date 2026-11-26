#!/usr/bin/env node
/**
 * 一次性迁移：给所有 wiki 站的 Footer 加一行反馈邮箱（2026-11-27）
 *
 * 背景：85/85 站的 /contact 页已有 zhaoq8278@gmail.com，但页脚只有一个 Contact 链接，
 * 反馈入口不够显眼。本脚本在每个站的 Footer 版权行之后插一行可见邮箱，
 * mailto 的 subject 带站名（URL 编码），方便按站归类用户来信。
 *
 * 用法：
 *   node others/add-footer-email-2026-11-27.mjs --dry-run
 *   node others/add-footer-email-2026-11-27.mjs
 *
 * 幂等：已含 zhaoq8278@gmail.com 的 Footer 直接跳过。
 * 模板 templates/wiki-base/components/Footer.tsx 由人工维护（用 {{SITE_NAME_URL}} token），不由本脚本改。
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DRY = process.argv.includes('--dry-run');
const EMAIL = 'zhaoq8278@gmail.com';

function snippetFor(siteName, hover, indent) {
  const enc = encodeURIComponent(`Feedback - ${siteName}`).replace(/'/g, '%27');
  const i = indent;
  return [
    `${i}{/* Feedback email — 每页可见的反馈通道，subject 带站名便于归类（2026-11-27 加） */}`,
    `${i}<p className="text-sm text-gray-500 text-center">`,
    `${i}  Feedback:{' '}`,
    `${i}  <a`,
    `${i}    href="mailto:${EMAIL}?subject=${enc}"`,
    `${i}    className="text-gray-400 ${hover} transition-colors duration-200"`,
    `${i}  >`,
    `${i}    ${EMAIL}`,
    `${i}  </a>`,
    `${i}</p>`,
    '',
  ].join('\n');
}

const dirs = fs
  .readdirSync(ROOT)
  .filter((d) => d.endsWith('wiki') && fs.statSync(path.join(ROOT, d)).isDirectory());

const stats = { total: dirs.length, added: 0, skipped: 0, failed: [] };

for (const d of dirs) {
  const file = path.join(ROOT, d, 'components', 'Footer.tsx');
  if (!fs.existsSync(file)) { stats.failed.push(`${d}: 无 components/Footer.tsx`); continue; }
  const src = fs.readFileSync(file, 'utf8');
  if (src.includes(EMAIL)) { stats.skipped++; continue; }

  const nameMatch = src.match(/&copy;\s*\d{4}\s+([^.]+)\./);
  if (!nameMatch) { stats.failed.push(`${d}: 版权行取不到站名`); continue; }
  const siteName = nameMatch[1].trim();

  const lines = src.split('\n');
  const anchorIdx = lines.findIndex((l) => l.includes('{/* Nav Links */}'));
  if (anchorIdx < 0) { stats.failed.push(`${d}: 找不到 {/* Nav Links */} 锚点`); continue; }
  const indent = (lines[anchorIdx].match(/^\s*/) || [''])[0];

  const hover = /hover:text-(?:cyan|amber|emerald|violet|rose|blue|teal|orange)-\d+/.exec(src)?.[0] || 'hover:text-cyan-400';
  const block = snippetFor(siteName, hover, indent).split('\n');

  lines.splice(anchorIdx, 0, ...block);
  if (!DRY) fs.writeFileSync(file, lines.join('\n'));
  stats.added++;
}

console.log(JSON.stringify({ ...stats, dryRun: DRY }, null, 1));
if (stats.failed.length) process.exitCode = 1;
