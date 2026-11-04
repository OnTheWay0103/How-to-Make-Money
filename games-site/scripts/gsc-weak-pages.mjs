#!/usr/bin/env node
/**
 * GSC 弱页 —— 「排得上、但 CTR 明显偏低」的落地页 → 改标题清单。
 *
 *   node scripts/gsc-weak-pages.mjs                 # 读 .agent/gsc-raw.json，全部站
 *   node scripts/gsc-weak-pages.mjs --site aincradwiki
 *   node scripts/gsc-weak-pages.mjs --refresh       # 先跑 gsc-pull 再分析
 *
 * 输出：keyword-results/{slug}-weak-pages.md
 *
 * ⚠️ 批 1 只用 GSC 的 CTR 口径。
 *    docs/STRATEGY-数据接口接入.md 4.2 里的完整判定还要 join GA4 的 sessions / 参与率，
 *    那是批 2 的事。本报告 MUST NOT 假装做过参与率判定 —— 文件头已写明这一点，
 *    避免有人把「CTR 偏低」误读成「词页不匹配」。
 *
 * 为什么不引入外部 CTR 基准（如「第 3 名应有 10% CTR」）：
 *   行业基准随查询意图、SERP 富摘要、品牌词比例大幅波动，套到我们这种小站上
 *   会得出「所有页都该改」的结论。这里只用站内自参照：同排名桶内部比。
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ledgerHostOfDir } from './lib/month-ledger.mjs';
import { siteNameOf } from './lib/site-pages.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const RAW_FILE = path.join(REPO, '.agent', 'gsc-raw.json');
const OUT_DIR = path.join(REPO, 'keyword-results');

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

const SITE_ARG = opt('--site');
const REFRESH = args.includes('--refresh');

// 排名桶：同一桶里的页面面对的 SERP 形态相近，CTR 才有可比性
const BUCKETS = [
  { label: '1-3', min: 1, max: 3 },
  { label: '4-10', min: 4, max: 10 },
  { label: '11-20', min: 11, max: 20 },
  { label: '21-50', min: 21, max: 50 },
];
const MIN_IMPRESSIONS = 100; // 低于 100 次曝光，CTR 波动太大，不判定
const MIN_BUCKET = 3; // 桶内不足 3 页，中位数没有意义
const WEAK_RATIO = 0.5; // CTR < 桶内中位数的一半 → 标题/描述没吸引力

/* ─── 站点清单 ──────────────────────────────────────────────────── */

function listSiteDirs() {
  return fs
    .readdirSync(REPO, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name.endsWith('wiki'))
    .map((e) => e.name)
    .sort();
}

function resolveSiteDir(arg) {
  for (const c of [arg, `${arg}wiki`]) {
    const dir = path.join(REPO, c);
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) return c;
  }
  return null;
}

const slugOf = (dir) => dir.replace(/wiki$/, '') || dir;

/* ─── 工具 ──────────────────────────────────────────────────────── */

const cell = (v) => String(v).replace(/\|/g, '\\|');
const pct = (v) => `${(v * 100).toFixed(2)}%`;

function median(values) {
  const a = [...values].sort((x, y) => x - y);
  const mid = Math.floor(a.length / 2);
  return a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2;
}

/** GSC 的 page 是完整 URL，报告里只留路径，和 GA4 landingPage 口径一致。 */
function pathOf(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

/**
 * 页面级聚合键：origin + pathname，丢掉 `#锚点`。
 *
 * 实测坑（2026-11-04，aincradwiki）：GSC 的 page 维度会把页内锚点当成独立 URL
 * 返回 —— 同一个 `/guides/builds-guide` 被拆成 20 行（`#build-1-…`、`#solo-play-rankings` 等），
 * 直接按原始 URL 分桶会得出「同一页既有 6.37% 又有 0.00%」这种荒谬结论。
 * 锚点不是落地页，MUST 合并回路径再算 CTR。
 */
function pageKey(url) {
  try {
    const u = new URL(url);
    return `${u.origin}${u.pathname}`;
  } catch {
    return url;
  }
}

/** 把 GSC 的原始 page 行按路径合并（点击/曝光求和，排名按曝光加权）。 */
function aggregatePages(rows) {
  const acc = new Map();
  for (const r of rows) {
    const key = pageKey(r.page);
    const cur = acc.get(key) ?? { page: key, clicks: 0, impressions: 0, weighted: 0 };
    cur.clicks += r.clicks;
    cur.impressions += r.impressions;
    cur.weighted += r.position * r.impressions;
    acc.set(key, cur);
  }
  return [...acc.values()].map((p) => ({
    page: p.page,
    clicks: p.clicks,
    impressions: p.impressions,
    ctr: p.impressions ? p.clicks / p.impressions : 0,
    position: p.impressions ? p.weighted / p.impressions : 0,
  }));
}

/* ─── 报告 ──────────────────────────────────────────────────────── */

function writeReport(dir, record, window) {
  const host = ledgerHostOfDir(dir);
  const siteName = siteNameOf(path.join(REPO, dir)) || dir;

  // 每个落地页曝光最高的 query —— 改标题时至少知道这页主要靠哪条词进来。
  // pairs 同样带锚点变体，先按 (query, 路径) 合并再取最大。
  const pairAcc = new Map();
  for (const p of record.pairs ?? []) {
    const key = `${p.query}\u0000${pageKey(p.page)}`;
    const cur = pairAcc.get(key);
    if (cur) cur.impressions += p.impressions;
    else pairAcc.set(key, { query: p.query, page: pageKey(p.page), impressions: p.impressions });
  }
  const topQueryOfPage = new Map();
  for (const p of pairAcc.values()) {
    const cur = topQueryOfPage.get(p.page);
    if (!cur || p.impressions > cur.impressions) topQueryOfPage.set(p.page, p);
  }

  const pages = aggregatePages(record.pages ?? []);
  const eligible = pages.filter((p) => p.impressions >= MIN_IMPRESSIONS);
  const overflow = eligible.filter((p) => p.position > 50).length;
  const judged = eligible.filter((p) => p.position >= 1 && p.position <= 50);

  const rows = [];
  for (const bucket of BUCKETS) {
    const inBucket = judged.filter((p) => p.position >= bucket.min && p.position <= bucket.max);
    if (!inBucket.length) continue;
    const enough = inBucket.length >= MIN_BUCKET;
    const med = enough ? median(inBucket.map((p) => p.ctr)) : null;

    for (const p of inBucket) {
      // 倍数 < 1 = 比同桶中位数差；倍数用来让人自己判断差距有多大
      const ratio = enough && med ? p.ctr / med : null;
      rows.push({
        bucket: bucket.label,
        page: pathOf(p.page),
        impressions: p.impressions,
        clicks: p.clicks,
        ctr: p.ctr,
        position: p.position,
        median: med,
        ratio,
        query: topQueryOfPage.get(p.page)?.query ?? '—',
        action: !enough ? '样本不足' : ratio != null && ratio < WEAK_RATIO ? '改 title/description' : '—',
      });
    }
  }

  // 按桶遍历会产出「桶内有序、桶间无序」的表；再整体按曝光降序一次，
  // 让人从上往下读就是「先看影响面最大的页」。桶信息仍在「同桶中位数」列。
  rows.sort((a, b) => b.impressions - a.impressions);

  const lines = [];
  lines.push(`# ${siteName}（${host}）弱页 — CTR 自参照`);
  lines.push('');
  lines.push(`- 数据窗口：${window.start} → ${window.end}（GSC 延迟 2-3 天，截止日已回退 2 天）`);
  lines.push('- 数据来自 GSC API，未估算。');
  lines.push(
    `- 筛选：曝光 ≥ ${MIN_IMPRESSIONS}；按平均排名分桶（${BUCKETS.map((b) => b.label).join(' / ')}）；桶内少于 ${MIN_BUCKET} 页一律「样本不足」不判定。`,
  );
  lines.push(`- 判定：页面 CTR < 同桶中位数 × ${WEAK_RATIO} → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。`);
  lines.push(
    '- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。',
  );
  lines.push(
    `- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。`,
  );
  if (overflow) lines.push(`- 另有 ${overflow} 个页排名 > 50，不在任何桶内，未纳入判定。`);
  lines.push('');
  lines.push('| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |');
  lines.push('|---|---|---|---|---|---|---|---|---|');
  if (!rows.length) {
    lines.push('| （无符合条件的页） | — | — | — | — | — | — | — | — |');
  } else {
    for (const r of rows) {
      lines.push(
        `| ${cell(r.page)} | ${r.impressions} | ${r.clicks} | ${pct(r.ctr)} | ${r.position.toFixed(1)} | ${
          r.median == null ? '—' : pct(r.median)
        } | ${r.ratio == null ? '—' : r.ratio.toFixed(2)} | ${cell(r.query)} | ${r.action} |`,
      );
    }
  }
  lines.push('');

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const out = path.join(OUT_DIR, `${slugOf(dir)}-weak-pages.md`);
  fs.writeFileSync(out, `${lines.join('\n')}\n`);
  return { out, rows: rows.length, weak: rows.filter((r) => r.action === '改 title/description').length };
}

/* ─── main ──────────────────────────────────────────────────────── */

if (REFRESH) {
  console.log('先跑 gsc-pull…\n');
  const pulled = spawnSync(
    process.execPath,
    [path.join(REPO, 'scripts', 'gsc-pull.mjs'), ...(SITE_ARG ? ['--site', resolveSiteDir(SITE_ARG) ?? SITE_ARG] : [])],
    { stdio: 'inherit', cwd: REPO },
  );
  if (pulled.status !== 0) {
    console.error(`\n✗ gsc-pull 失败（exit ${pulled.status}），不继续分析`);
    process.exit(pulled.status ?? 1);
  }
  console.log('');
}

if (!fs.existsSync(RAW_FILE)) {
  console.error(`✗ 找不到 ${path.relative(REPO, RAW_FILE)}`);
  console.error('  先跑 node scripts/gsc-pull.mjs（或加 --refresh 一步到位）');
  process.exit(2);
}

const raw = JSON.parse(fs.readFileSync(RAW_FILE, 'utf8'));

let dirs;
if (SITE_ARG) {
  const dir = resolveSiteDir(SITE_ARG);
  if (!dir) {
    console.error(`✗ 找不到站点目录：${SITE_ARG}`);
    process.exit(2);
  }
  dirs = [dir];
} else {
  dirs = listSiteDirs();
}

console.log(`GSC 弱页：窗口 ${raw.window.start} → ${raw.window.end}\n`);

let written = 0;
const skipped = [];
for (const dir of dirs) {
  const host = ledgerHostOfDir(dir);
  const record = raw.sites?.[host];
  if (!record) {
    skipped.push(`${dir}（raw 里没有，可能上次拉数中断）`);
    continue;
  }
  if (record.status === 'forbidden' || record.status === 'error') {
    skipped.push(`${dir}（${record.status}）`);
    continue;
  }
  const { out, rows, weak } = writeReport(dir, record, raw.window);
  written++;
  console.log(`✓ ${path.relative(REPO, out)}  ${rows} 行（改标题 ${weak}）`);
}

console.log(`\n完成：写 ${written} 份，跳过 ${skipped.length} 站`);
if (skipped.length) {
  for (const s of skipped) console.log(`  · ${s}`);
}
