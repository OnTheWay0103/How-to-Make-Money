#!/usr/bin/env node
/**
 * GSC 弱页 —— 「排得上、但 CTR 明显偏低」的落地页 → 改标题清单。
 *
 *   node scripts/gsc-weak-pages.mjs                 # 读 logs/gsc-raw.json，全部站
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
import { fetchTraffic, gaIdByDir } from './lib/dashboard-traffic.mjs';
import {
  BUCKETS,
  MIN_IMPRESSIONS,
  MIN_BUCKET,
  WEAK_RATIO,
  aggregatePages,
  weakPageRows,
  median,
  deviceGapRows,
  DEVICE_RATIO,
  DEVICE_MIN_MOBILE,
  DEVICE_MIN_DESKTOP,
  DEVICE_GAP_ACTION,
} from './lib/weak-pages.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const RAW_FILE = path.join(REPO, 'logs', 'gsc-raw.json');
const OUT_DIR = path.join(REPO, 'keyword-results');

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

const SITE_ARG = opt('--site');
const REFRESH = args.includes('--refresh');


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

/* ─── 报告 ──────────────────────────────────────────────────────── */

function writeReport(dir, record, window, gaTopPages = null) {
  const host = ledgerHostOfDir(dir);
  const siteName = siteNameOf(path.join(REPO, dir)) || dir;

  const pages = aggregatePages(record.pages ?? []);
  const overflow = pages.filter((p) => p.impressions >= MIN_IMPRESSIONS && p.position > 50).length;
  const rows = weakPageRows(record);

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
    `- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。`,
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

  // 设备维度（2027-01-01 加）：mobile CTR 明显低于 desktop → 手机 SERP 标题被截断的典型信号
  const devRows = deviceGapRows(record);
  const devGaps = devRows.filter((r) => r.weak);
  if (devRows.length) {
    lines.push('## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）');
    lines.push('');
    lines.push(`- 口径：mobile 曝光 ≥ ${DEVICE_MIN_MOBILE} 且 desktop 曝光 ≥ ${DEVICE_MIN_DESKTOP}；mobile CTR < desktop CTR × ${DEVICE_RATIO} 且差值 ≥ 1 个百分点 → 判 mobile-gap。`);
    lines.push(`- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。`);
    lines.push('');
    lines.push('| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |');
    lines.push('|---|---:|---:|---:|---:|---:|---|');
    if (!devGaps.length) {
      lines.push('| （无 mobile-gap 页） | — | — | — | — | — | — |');
    } else {
      for (const r of devGaps) {
        lines.push(`| ${cell(r.page)} | ${r.mobileImpressions} | ${pct(r.mobileCtr)} | ${r.desktopImpressions} | ${pct(r.desktopCtr)} | ${r.ratio.toFixed(2)} | ${DEVICE_GAP_ACTION} |`);
      }
    }
    lines.push('');
  }

  // GA4 落地页参与率（2027-01-01 加，§4.2 批 2）：join 键 = 路径
  // 判定：sessions ≥ 20 且 该页 engagementRate 比本站其他页中位数低 10 个百分点以上 → 词页不匹配
  let gaGap = 0;
  if (gaTopPages && gaTopPages.length) {
    const withRate = gaTopPages.filter((p) => (p.sessions ?? 0) >= 20 && p.engagementRate != null);
    const rates = withRate.map((p) => p.engagementRate);
    const medRate = rates.length ? median(rates) : null;
    const gaRows = [];
    for (const r of rows) {
      const hit = gaTopPages.find((p) => p.path === r.page || p.path === r.page + '/');
      if (!hit) continue;
      const sessions = hit.sessions ?? 0;
      const rate = hit.engagementRate;
      const mismatch = sessions >= 20 && rate != null && medRate != null && (medRate - rate) >= 0.10;
      if (mismatch) gaGap++;
      gaRows.push({ ...r, sessions, rate, mismatch });
    }
    if (gaRows.length) {
      lines.push('## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）');
      lines.push('');
      lines.push(`- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（${medRate == null ? '—' : (medRate * 100).toFixed(1) + '%'}）低 10 个百分点以上 → 判「词页不匹配」。`);
      lines.push('- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。');
      lines.push('- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。');
      lines.push('');
      lines.push('| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |');
      lines.push('|---|---|---:|---:|---:|---|');
      for (const g of gaRows) {
        lines.push(`| ${cell(g.page)} | ${pct(g.ctr)} | ${g.sessions} | ${g.rate == null ? '—' : pct(g.rate)} | ${medRate != null && g.rate != null ? ((g.rate - medRate) * 100).toFixed(1) + 'pt' : '—'} | ${g.sessions < 20 ? '样本不足' : g.mismatch ? '词页不匹配：改首段直答 / 补内容' : '—'} |`);
      }
      lines.push('');
    }
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const out = path.join(OUT_DIR, `${slugOf(dir)}-weak-pages.md`);
  fs.writeFileSync(out, `${lines.join('\n')}\n`);
  return { out, rows: rows.length, weak: rows.filter((r) => r.action === '改 title/description').length, mobileGap: devGaps.length, gaGap };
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

// GA4 落地页参与率（via dashboard /api/traffic）——取不到就跳过这一节，MUST NOT 判死
let traffic = null;
try {
  traffic = fetchTraffic();
} catch (e) {
  console.warn(`⚠️ GA4 traffic 不可判定，跳过参与率 join：${String(e.message || e).slice(0, 120)}`);
}
const gaByDir = new Map();
if (traffic) {
  const gaIds = gaIdByDir(REPO);
  for (const [dir, gaId] of gaIds) {
    const hit = traffic.sites.find((s) => s.site.gaId === gaId);
    if (hit?.topPages?.length) gaByDir.set(dir, hit.topPages);
  }
}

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
  const { out, rows, weak, mobileGap, gaGap } = writeReport(dir, record, raw.window, gaByDir.get(dir) || null);
  written++;
  console.log(`✓ ${path.relative(REPO, out)}  ${rows} 行（改标题 ${weak}${mobileGap ? `，mobile-gap ${mobileGap}` : ''}${gaGap ? `，GA4 词页不匹配 ${gaGap}` : ''}）`);
}

console.log(`\n完成：写 ${written} 份，跳过 ${skipped.length} 站`);
if (skipped.length) {
  for (const s of skipped) console.log(`  · ${s}`);
}
