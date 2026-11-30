#!/usr/bin/env node
/**
 * gsc-submit-sitemaps.mjs — 给「已验证」的站点自动提交 sitemap.xml
 *
 * 背景（2026-11-30）：用户已验证 6 个新站，并希望以后不再手动提交 sitemap。
 * GSC 的 sitemaps.submit 只要属性是 siteOwner/siteFullUser 就能调；未验证会 403。
 * 这个脚本每天跟着定时轮跑一次，把 V1 站目录对应的已验属性补齐：
 *   - 属性不存在 / 未验证 → 跳过并在输出里点名（仍需要用户点一次「验证」）
 *   - 已提交且 lastSubmitted 在 --max-age 天内 → 跳过（不每天刷）
 *   - 没有 sitemap / 过期 → PUT sitemap.xml，再用 listSitemaps 复核
 *
 * 用法：
 *   node scripts/gsc-submit-sitemaps.mjs                 # 全部 V1 站，7 天刷新阈值
 *   node scripts/gsc-submit-sitemaps.mjs --max-age 0     # 强制重提
 *   node scripts/gsc-submit-sitemaps.mjs --site foo.vercel.app
 *   node scripts/gsc-submit-sitemaps.mjs --dry-run --json
 */
import fs from 'node:fs';
import path from 'node:path';
import { gscRequest, listSites, listSitemaps, siteUrlOf } from './lib/gsc.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const val = (f, d) => {
  const i = argv.indexOf(f);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d;
};

const DRY = has('--dry-run');
const JSON_OUT = has('--json');
const MAX_AGE_DAYS = Math.max(0, Number(val('--max-age', '30')) || 0);
const ONLY = val('--site');

function targets() {
  if (ONLY) return [ONLY.replace(/^https?:\/\//, '').replace(/\/+$/, '')];
  return fs
    .readdirSync(ROOT)
    .filter((d) => d.endsWith('wiki') && fs.statSync(path.join(ROOT, d)).isDirectory())
    .map((d) => `${d}.vercel.app`);
}

const sites = await listSites();
const byUrl = new Map(sites.map((s) => [s.siteUrl, s]));

const rows = [];
for (const host of targets()) {
  const url = siteUrlOf(host);
  const entry = byUrl.get(url);
  if (!entry) { rows.push({ host, status: 'skip', why: 'GSC 里没有这个属性' }); continue; }
  if (entry.permissionLevel === 'siteUnverifiedUser') {
    rows.push({ host, status: 'skip', why: '属性未验证（需本人在 GSC 点一次「验证」）' });
    continue;
  }

  const maps = await listSitemaps(url);
  const existing = maps.find((m) => m.path === `${url}sitemap.xml`);
  if (existing && MAX_AGE_DAYS > 0) {
    const age = (Date.now() - Date.parse(existing.lastSubmitted || 0)) / 864e5;
    if (Number.isFinite(age) && age < MAX_AGE_DAYS) {
      rows.push({ host, status: 'ok', why: `已提交（${Math.floor(age)} 天前）` });
      continue;
    }
  }

  if (DRY) { rows.push({ host, status: 'would-submit', why: existing ? '过期' : '无 sitemap' }); continue; }

  try {
    await gscRequest(`/sites/${encodeURIComponent(url)}/sitemaps/${encodeURIComponent(url + 'sitemap.xml')}`, { method: 'PUT' });
    const after = await listSitemaps(url);
    const got = after.find((m) => m.path === `${url}sitemap.xml`);
    rows.push({
      host,
      status: 'submitted',
      why: got ? `lastSubmitted ${got.lastSubmitted}` : '提交后未读回（稍后复核）',
      warnings: got?.warnings ?? null,
      errors: got?.errors ?? null,
    });
  } catch (e) {
    rows.push({ host, status: 'fail', why: String(e.message || e).slice(0, 160) });
  }
}

const summary = {
  checked: rows.length,
  submitted: rows.filter((r) => r.status === 'submitted').length,
  ok: rows.filter((r) => r.status === 'ok').length,
  skipped: rows.filter((r) => r.status === 'skip').length,
  failed: rows.filter((r) => r.status === 'fail').length,
  maxAgeDays: MAX_AGE_DAYS,
  dryRun: DRY,
  rows,
};

if (JSON_OUT) {
  console.log(JSON.stringify(summary, null, 2));
} else {
  console.log(
    `GSC sitemap：检查 ${summary.checked}｜提交 ${summary.submitted}｜已是最新 ${summary.ok}｜跳过 ${summary.skipped}｜失败 ${summary.failed}` +
      (DRY ? '（dry-run）' : ''),
  );
  for (const r of rows.filter((x) => x.status !== 'ok')) console.log(`  ${r.status.padEnd(9)} ${r.host} — ${r.why}`);
}
process.exit(summary.failed ? 1 : 0);
