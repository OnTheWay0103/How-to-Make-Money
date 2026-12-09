#!/usr/bin/env node
/**
 * 一次性迁移（2026-12-09）：给 dashboard 站点注册表补 createdAt（建站日）。
 *
 * 现状：114 个 gaId 条目里只有 50 个有 createdAt。这里用仓库事实补齐：
 *   gaId → 站点目录（读 <site>/lib/seo-config.ts）→ git 首次提交 package.json 的日期。
 * 找不到目录或 git 日期的条目原样保留，不猜。
 *
 * 用法：node others/backfill-dashboard-createdat-2026-12-09.mjs [--apply]
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const REG = path.join(ROOT, 'dashboard', 'lib', 'sites.ts');
const APPLY = process.argv.includes('--apply');

// gaId → dir
const gaToDir = new Map();
for (const d of fs.readdirSync(ROOT)) {
  if (!d.endsWith('wiki')) continue;
  const f = path.join(ROOT, d, 'lib', 'seo-config.ts');
  if (!fs.existsSync(f)) continue;
  const m = fs.readFileSync(f, 'utf8').match(/googleAnalyticsId:\s*['"](G-[A-Z0-9]+)['"]/);
  if (m) gaToDir.set(m[1], d);
}

function firstCommitDate(dir) {
  try {
    const out = execFileSync(
      'git',
      ['log', '--diff-filter=A', '--format=%ad', '--date=short', '--', `${dir}/package.json`],
      { cwd: ROOT, encoding: 'utf8' },
    ).trim().split('\n').filter(Boolean);
    if (out.length) return out[out.length - 1];
    const any = execFileSync('git', ['log', '--reverse', '--format=%ad', '--date=short', '--', dir], {
      cwd: ROOT, encoding: 'utf8',
    }).trim().split('\n').filter(Boolean);
    return any[0] || null;
  } catch {
    return null;
  }
}

let src = fs.readFileSync(REG, 'utf8');
const blocks = [...src.matchAll(/\{\n([\s\S]*?)\n  \},/g)];
let filled = 0, missing = [];

for (const b of blocks) {
  const body = b[1];
  const ga = (body.match(/gaId:\s*'([^']+)'/) || [])[1];
  if (!ga) continue;
  if (/createdAt:/.test(body)) continue;
  const dir = gaToDir.get(ga);
  const date = dir ? firstCommitDate(dir) : null;
  if (!date) {
    missing.push(dir || ga);
    continue;
  }
  const newBody = body.replace(/(\n\s*gaId:\s*'[^']+',)/, `$1\n    createdAt: '${date}',`);
  src = src.replace(b[0], b[0].replace(body, newBody));
  filled++;
}

console.log(`${APPLY ? 'APPLIED' : 'DRY-RUN'}: ${filled} entries ${APPLY ? 'filled' : 'would fill'}; skipped without date: ${missing.length}`);
if (missing.length) console.log('no date:', missing.join(', '));
if (APPLY) fs.writeFileSync(REG, src);
