#!/usr/bin/env node
/**
 * portfolio-report.mjs — 每周组合数据复盘（GA4 / GSC / Adsterra → 一份 Markdown）
 *
 * 数据源与口径：
 *   - GA4：dashboard `/api/traffic`（近 30 天 PV/UV/环比）
 *   - GSC：Search Analytics，默认最近 28 个完整日（结束日 = 今天 - 2 天）
 *   - Adsterra：Publisher API 近 30 天，按 domain + placement 聚合
 *   - 生命周期：读 `logs/lifecycle-report.md` 的 D 档标记（由 lifecycle-report.mjs 生成）
 *
 * 用法：
 *   node scripts/portfolio-report.mjs                 # 写 logs/weekly-report-YYYY-MM-DD.md + .json
 *   node scripts/portfolio-report.mjs --out /tmp/x.md
 *   node scripts/portfolio-report.mjs --days 30 --gsc-days 28 --top 15
 *   node scripts/portfolio-report.mjs --quiet         # 只打印摘要
 *
 * 退出码：0 正常；1 数据源不可判定（traffic/Adsterra 失败）。GSC 单站失败只记不可判定，不中止。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fetchTraffic, trafficByDir } from './lib/dashboard-traffic.mjs';
import { fetchAdsterra, loadToken, API_BASE } from './lib/adsterra.mjs';
import { listSites, listSitemaps, searchAnalytics, siteUrlOf } from './lib/gsc.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const val = (f, d) => {
  const i = argv.indexOf(f);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d;
};

const DAYS = Math.max(1, Number(val('--days', '30')) || 30);
const GSC_DAYS = Math.max(1, Number(val('--gsc-days', '28')) || 28);
const TOP = Math.max(5, Number(val('--top', '15')) || 15);
const QUIET = has('--quiet');
const OUT = val('--out', null);

const pad = (n) => String(n).padStart(2, '0');
const fmtDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = new Date();
const gscEnd = new Date(today.getTime() - 2 * 864e5);
const gscStart = new Date(gscEnd.getTime() - (GSC_DAYS - 1) * 864e5);
const GSC_START = fmtDate(gscStart);
const GSC_END = fmtDate(gscEnd);
const gscPrevEnd = new Date(gscStart.getTime() - 864e5);
const gscPrevStart = new Date(gscPrevEnd.getTime() - (GSC_DAYS - 1) * 864e5);
const GSC_PREV_START = fmtDate(gscPrevStart);
const GSC_PREV_END = fmtDate(gscPrevEnd);
const TODAY = fmtDate(today);

const dirs = fs.readdirSync(ROOT).filter((d) => d.endsWith('wiki') && fs.statSync(path.join(ROOT, d)).isDirectory());

/* ─── 数据拉取 ─────────────────────────────────────────────────────── */
let traffic;
try {
  traffic = await fetchTraffic();
} catch (e) {
  console.error(`❌ GA4/dashboard 不可判定：${String(e.message || e).slice(0, 200)}`);
  process.exit(1);
}
const { byDir: trafficByDirMap } = trafficByDir(traffic);

let ads;
try {
  ads = await fetchAdsterra({ days: DAYS });
} catch (e) {
  console.error(`❌ Adsterra 不可判定：${String(e.message || e).slice(0, 200)}`);
  process.exit(1);
}
const adByHost = ads.byDomain;

// placement 级：NativeBanner vs SocialBar（决定收入结构）
async function placementAgg() {
  const token = loadToken();
  if (!token) return null;
  const H = { 'X-API-Key': token, Accept: 'application/json' };
  const get = async (p) => {
    const r = await fetch(`${API_BASE}${p}`, { headers: H });
    return r.ok ? r.json() : null;
  };
  const dom = await get('/domains.json');
  const idTitle = new Map((dom?.items || dom?.data || dom || []).map((d) => [String(d.id ?? d.domain_id), d.title ?? d.name ?? d.domain]));
  const pl = await get('/placements.json');
  const plTitle = new Map((pl?.items || pl?.data || []).map((p) => [String(p.id ?? p.placement_id), p.title || p.alias || '?']));
  const finish = fmtDate(today);
  const start = fmtDate(new Date(today.getTime() - (DAYS - 1) * 864e5));
  const url = new URL(`${API_BASE}/stats.json`);
  url.searchParams.set('start_date', start);
  url.searchParams.set('finish_date', finish);
  for (const g of ['domain', 'placement']) url.searchParams.append('group_by[]', g);
  const r = await fetch(url, { headers: H });
  if (!r.ok) return null;
  const j = await r.json();
  const agg = {};
  const nativeBySite = {};
  for (const x of j.items || []) {
    const name = (plTitle.get(String(x.placement)) || 'unknown').replace(/_\d+$/, '');
    const e = (agg[name] ??= { impr: 0, clicks: 0, rev: 0 });
    e.impr += x.impression || 0;
    e.clicks += x.clicks || 0;
    e.rev += x.revenue || 0;
    if (name === 'NativeBanner') {
      const t = idTitle.get(String(x.domain));
      if (t) nativeBySite[t] = (nativeBySite[t] || 0) + (x.impression || 0);
    }
  }
  return { agg, nativeBySite, window: { start, finish } };
}
const placement = await placementAgg().catch(() => null);

// GSC：所有已验证属性，逐站总计
const gscSites = await listSites();
const gscByUrl = new Map(gscSites.map((s) => [s.siteUrl, s]));

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

const rows = [];
await mapLimit(dirs, 4, async (dir) => {
  const host = `${dir}.vercel.app`;
  const url = siteUrlOf(host);
  const t = trafficByDirMap.get(dir) || null;
  const ad = adByHost.get(host) || null;
  const gs = gscByUrl.get(url) || null;
  let gsc = null;
  let gscPrev = null;
  let sitemap = null;
  if (gs && gs.permissionLevel !== 'siteUnverifiedUser') {
    try {
      const r = await searchAnalytics(url, { startDate: GSC_START, endDate: GSC_END, dimensions: [], rowLimit: 1 });
      const row = r.rows?.[0] || { clicks: 0, impressions: 0, ctr: 0, position: null };
      gsc = { clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position };
    } catch (e) {
      gsc = { error: String(e.message || e).slice(0, 80) };
    }
    try {
      const pv = await searchAnalytics(url, { startDate: GSC_PREV_START, endDate: GSC_PREV_END, dimensions: [], rowLimit: 1 });
      const p = pv.rows?.[0] || { clicks: 0, impressions: 0, ctr: 0, position: null };
      gscPrev = { clicks: p.clicks, impressions: p.impressions, ctr: p.ctr, position: p.position };
    } catch {}
    try {
      const maps = await listSitemaps(url);
      const m = maps.find((x) => x.path === `${url}sitemap.xml`) || maps[0] || null;
      sitemap = m ? { lastDownloaded: m.lastDownloaded || null, submitted: m.contents?.[0]?.submitted ?? null } : null;
    } catch {}
  }
  const guidesDir = path.join(ROOT, dir, 'content', 'guides');
  const guides = fs.existsSync(guidesDir) ? fs.readdirSync(guidesDir).filter((f) => f.endsWith('.md')).length : 0;
  const zPath = path.join(ROOT, dir, 'lib', 'adsterra-zones.ts');
  let zones = { global: false, guide: false };
  if (fs.existsSync(zPath)) {
    const s = fs.readFileSync(zPath, 'utf8');
    zones = { global: /global:\s*\[\s*\{/.test(s), guide: /guide:\s*\[\s*\{/.test(s) };
  }
  rows.push({
    dir, host,
    pv30: t?.pv ?? 0, users30: t?.users ?? 0, sessions30: t?.sessions ?? 0, pvChange: t?.change ?? null,
    revenue30: ad?.revenue ?? 0, adImpr: ad?.impressions ?? 0, adClicks: ad?.clicks ?? 0,
    gsc, gscPrev, gscState: gs ? gs.permissionLevel : 'missing', sitemap, guides, zones,
  });
});

// 高机会查询：GSC 曝光前 TOP 站
const topByImpr = rows.filter((r) => r.gsc && !r.gsc.error && r.gsc.impressions > 0).sort((a, b) => b.gsc.impressions - a.gsc.impressions).slice(0, TOP);
const queryRows = [];
for (const r of topByImpr) {
  try {
    const q = await searchAnalytics(siteUrlOf(r.host), { startDate: GSC_START, endDate: GSC_END, dimensions: ['query'], rowLimit: 25 });
    for (const row of q.rows || []) queryRows.push({ site: r.host, query: row.keys[0], clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position });
  } catch {}
}

/* ─── 内容更新页观察名单（GSC 当前 28 天 vs 前 28 天）────────────────── */
const WATCH = [
  { dir: 'sephiriawiki', page: '/guides/weapons-guide', note: '1.0.31 重写' },
  { dir: 'sephiriawiki', page: '/tier-list', note: '1.0.31 tier list' },
  { dir: 'spiritvalewiki', page: '/guides/builds-guide', note: '0.31.0 build 更新' },
  { dir: 'spiritvalewiki', page: '/guides/cards-guide', note: '0.31.0 cards 更新' },
  { dir: 'themoundwiki', page: '/guides/enemy-bestiary', note: 'enemies 直答 + FAQ' },
  { dir: 'themoundwiki', page: '/guides/weapons-guide', note: 'weapons 直答表' },
];
async function pageTotals(url, page, start, end) {
  const expression = url.replace(/\/$/, '') + page;
  const r = await searchAnalytics(url, {
    startDate: start,
    endDate: end,
    dimensions: [],
    dimensionFilterGroups: [{ filters: [{ dimension: 'page', operator: 'equals', expression }] }],
    rowLimit: 1,
  });
  const row = r.rows?.[0];
  return row ? { clicks: row.clicks, impressions: row.impressions, position: row.position } : { clicks: 0, impressions: 0, position: null };
}
const watchRows = [];
for (const w of WATCH) {
  const url = siteUrlOf(`${w.dir}.vercel.app`);
  try {
    const [cur, prev] = await Promise.all([
      pageTotals(url, w.page, GSC_START, GSC_END),
      pageTotals(url, w.page, GSC_PREV_START, GSC_PREV_END),
    ]);
    watchRows.push({ ...w, cur, prev });
  } catch (e) {
    watchRows.push({ ...w, error: String(e.message || e).slice(0, 80) });
  }
}

/* ─── D 档名单（读 lifecycle 报告）────────────────────────────────── */
const dTier = new Set();
const lcPath = path.join(ROOT, 'logs', 'lifecycle-report.md');
if (fs.existsSync(lcPath)) {
  for (const line of fs.readFileSync(lcPath, 'utf8').split('\n')) {
    if (!line.includes('| 不再维护 |')) continue;
    const m = line.match(/^\|\s*([a-z0-9]+wiki)\s*\|/);
    if (m) dTier.add(m[1]);
  }
}

/* ─── 汇总 ─────────────────────────────────────────────────────────── */
const totals = rows.reduce((a, r) => {
  a.pv += r.pv30; a.users += r.users30; a.revenue += r.revenue30; a.adImpr += r.adImpr; a.adClicks += r.adClicks;
  if (r.gsc && !r.gsc.error) { a.gscClicks += r.gsc.clicks; a.gscImpr += r.gsc.impressions; }
  return a;
}, { pv: 0, users: 0, revenue: 0, adImpr: 0, adClicks: 0, gscClicks: 0, gscImpr: 0 });

const sortedByRev = [...rows].sort((a, b) => b.revenue30 - a.revenue30);
const sortedByPv = [...rows].sort((a, b) => b.pv30 - a.pv30);
const top5Rev = sortedByRev.slice(0, 5).reduce((n, r) => n + r.revenue30, 0);
const zeroRevWithPv = rows.filter((r) => r.pv30 >= 20 && r.revenue30 === 0);
const noZones = rows.filter((r) => !r.zones.global || !r.zones.guide);
const unverified = rows.filter((r) => r.gscState === 'siteUnverifiedUser');
const missingGsc = rows.filter((r) => r.gscState === 'missing');
const lowCtr = rows.filter((r) => r.gsc && !r.gsc.error && r.gsc.impressions >= 500 && r.gsc.ctr < 0.01).sort((a, b) => b.gsc.impressions - a.gsc.impressions);
const lowPv = rows.filter((r) => r.pv30 < 50);
const staleSitemap = rows.filter((r) => r.sitemap?.lastDownloaded && (today - new Date(r.sitemap.lastDownloaded)) / 864e5 > 14);
const oppCtr = queryRows.filter((q) => q.impressions >= 200 && q.ctr < 0.02).sort((a, b) => b.impressions - a.impressions).slice(0, 25);
const oppRank = queryRows.filter((q) => q.position >= 4 && q.position <= 10 && q.impressions >= 200).sort((a, b) => b.impressions - a.impressions).slice(0, 25);

const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', { maximumFractionDigits: d });
const pct = (x) => `${(x * 100).toFixed(1)}%`;
const money = (x) => `$${Number(x).toFixed(2)}`;
const rpm = (r) => (r.pv30 ? (r.revenue30 / r.pv30) * 1000 : null);
const ecpm = (r) => (r.adImpr ? (r.revenue30 / r.adImpr) * 1000 : null);
const dAge = (iso) => (iso ? Math.floor((today - new Date(iso)) / 864e5) : null);

const lines = [];
lines.push(`# 周度数据复盘 ${TODAY}`, '');
lines.push(`> 窗口：GA4/Adsterra 近 ${DAYS} 天；GSC ${GSC_START} ~ ${GSC_END}（${GSC_DAYS} 天）。`);
lines.push('> 口径：PV/UV 取 GA4；GSC 点击/曝光与 Adsterra 点击/曝光分开看，MUST NOT 相加；RPM = 广告收入 ÷ GA4 PV；eCPM = 收入 ÷ Adsterra 曝光。');
lines.push(`> 站点：${rows.length} 个 V1 目录；GA4 有数据 ${rows.filter((r) => r.pv30 > 0).length} 个；D 档（不再维护）${dTier.size} 个。`, '');

lines.push('## 1. 总览', '', '| 指标 | 数值 |', '|---|---:|');
lines.push(`| 站点数 | ${rows.length} |`);
lines.push(`| PV / UV | ${fmt(totals.pv)} / ${fmt(totals.users)} |`);
lines.push(`| Adsterra 收入 | ${money(totals.revenue)} |`);
lines.push(`| 广告曝光 / 点击 | ${fmt(totals.adImpr)} / ${fmt(totals.adClicks)}（CTR ${totals.adImpr ? pct(totals.adClicks / totals.adImpr) : '—'}） |`);
lines.push(`| 组合 RPM / eCPM | ${totals.pv ? money((totals.revenue / totals.pv) * 1000) : '—'} / ${totals.adImpr ? money((totals.revenue / totals.adImpr) * 1000) : '—'} |`);
lines.push(`| GSC 点击 / 曝光 / CTR | ${fmt(totals.gscClicks)} / ${fmt(totals.gscImpr)} / ${totals.gscImpr ? pct(totals.gscClicks / totals.gscImpr) : '—'} |`);
lines.push(`| 收入 Top5 占比 | ${totals.revenue ? pct(top5Rev / totals.revenue) : '—'} |`, '');

if (placement) {
  lines.push('### 1.1 广告位结构（NativeBanner vs SocialBar）', '', '| 位 | 曝光 | 点击 | 收入 | CPM | CTR |', '|---|---:|---:|---:|---:|---:|');
  for (const [k, v] of Object.entries(placement.agg).sort((a, b) => b[1].rev - a[1].rev)) {
    lines.push(`| ${k} | ${fmt(v.impr)} | ${fmt(v.clicks)} | ${money(v.rev)} | ${v.impr ? money((v.rev / v.impr) * 1000) : '—'} | ${v.impr ? pct(v.clicks / v.impr) : '—'} |`);
  }
  lines.push('', '> 若 NativeBanner 的 CPM 远高于 SocialBar，收入杠杆是「让更多访问落在攻略页」，不是加 SocialBar。', '');
}

lines.push(`## 2. 流量 Top ${TOP}`, '', '| 站点 | PV | UV | 环比 | GSC 曝光 | GSC 点击 | 收入 | RPM | D档 |', '|---|---:|---:|---:|---:|---:|---:|---:|---|');
for (const r of sortedByPv.slice(0, TOP)) {
  lines.push(`| ${r.dir} | ${fmt(r.pv30)} | ${fmt(r.users30)} | ${r.pvChange == null ? '—' : r.pvChange + '%'} | ${r.gsc && !r.gsc.error ? fmt(r.gsc.impressions) : '—'} | ${r.gsc && !r.gsc.error ? fmt(r.gsc.clicks) : '—'} | ${money(r.revenue30)} | ${rpm(r) == null ? '—' : money(rpm(r))} | ${dTier.has(r.dir) ? 'D' : ''} |`);
}
lines.push('');

lines.push(`## 3. 收入 Top ${TOP}`, '', '| 站点 | 收入 | 曝光 | 点击 | eCPM | PV | RPM | D档 |', '|---|---:|---:|---:|---:|---:|---:|---|');
for (const r of sortedByRev.slice(0, TOP)) {
  lines.push(`| ${r.dir} | ${money(r.revenue30)} | ${fmt(r.adImpr)} | ${fmt(r.adClicks)} | ${ecpm(r) == null ? '—' : money(ecpm(r))} | ${fmt(r.pv30)} | ${rpm(r) == null ? '—' : money(rpm(r))} | ${dTier.has(r.dir) ? 'D' : ''} |`);
}
lines.push('');

lines.push('## 4. 问题清单（本周）', '');
lines.push(`### 4.1 有 PV 但零广告收入（≥20 PV）：${zeroRevWithPv.length}`, '');
if (zeroRevWithPv.length) {
  lines.push('| 站点 | PV | 广告曝光 | zones | 建议 |', '|---|---:|---:|---|---|');
  for (const r of zeroRevWithPv.sort((a, b) => b.pv30 - a.pv30)) lines.push(`| ${r.dir} | ${fmt(r.pv30)} | ${fmt(r.adImpr)} | ${r.zones.global ? 'G' : '—'}${r.zones.guide ? 'N' : '—'} | 先跑 check-ad-slots --live；PV<50 时多为样本/AdBlock，观察 |`);
} else lines.push('无。');
lines.push('');
lines.push(`### 4.2 zones 未配齐：${noZones.length} 站`, '');
lines.push(noZones.length ? noZones.map((r) => r.dir).join('、') : '无。');
lines.push('');
lines.push(`### 4.3 GSC 缺失 / 未验证：${missingGsc.length + unverified.length} 站`, '');
if (missingGsc.length) lines.push(`- 缺失：${missingGsc.map((r) => r.dir).join('、')}`);
if (unverified.length) lines.push(`- 未验证：${unverified.map((r) => r.dir).join('、')}`);
if (!missingGsc.length && !unverified.length) lines.push('无。');
lines.push('');
lines.push(`### 4.4 低 CTR（曝光≥500，CTR<1%）：${lowCtr.length} 站`, '');
if (lowCtr.length) {
  lines.push('| 站点 | 曝光 | 点击 | CTR | 平均排名 | 建议 |', '|---|---:|---:|---:|---:|---|');
  for (const r of lowCtr) lines.push(`| ${r.dir} | ${fmt(r.gsc.impressions)} | ${fmt(r.gsc.clicks)} | ${pct(r.gsc.ctr)} | ${r.gsc.position?.toFixed(1) ?? '—'} | 用高曝光查询重写 title/description/首段 |`);
} else lines.push('无。');
lines.push('');
lines.push(`### 4.5 sitemap 超过 14 天未下载：${staleSitemap.length} 站`, '');
lines.push(staleSitemap.length ? staleSitemap.map((r) => `${r.dir}（${dAge(r.sitemap.lastDownloaded)} 天）`).join('、') : '无。');
lines.push('');
lines.push(`### 4.6 D 档（不再维护，不删站）：${dTier.size} 站`, '');
lines.push(dTier.size ? [...dTier].sort().join('、') : '无。');
lines.push('');

lines.push('## 5. GSC 高机会查询', '');
lines.push('### 5.1 高曝光低 CTR（曝光≥200，CTR<2%）', '', '| 站点 | 查询 | 曝光 | 点击 | CTR | 排名 |', '|---|---|---:|---:|---:|---:|');
for (const q of oppCtr) lines.push(`| ${q.site} | ${q.query.replace(/\|/g, '\\|')} | ${fmt(q.impressions)} | ${fmt(q.clicks)} | ${pct(q.ctr)} | ${q.position.toFixed(1)} |`);
if (!oppCtr.length) lines.push('| — | 无 | — | — | — | — |');
lines.push('');
lines.push('### 5.2 排名 4–10（曝光≥200）', '', '| 站点 | 查询 | 曝光 | 点击 | CTR | 排名 |', '|---|---|---:|---:|---:|---:|');
for (const q of oppRank) lines.push(`| ${q.site} | ${q.query.replace(/\|/g, '\\|')} | ${fmt(q.impressions)} | ${fmt(q.clicks)} | ${pct(q.ctr)} | ${q.position.toFixed(1)} |`);
if (!oppRank.length) lines.push('| — | 无 | — | — | — | — |');
lines.push('');

lines.push('## 6. 本周动作（自动生成，按投入产出排序）', '');
let n = 1;
if (zeroRevWithPv.length) lines.push(`${n++}. 修「有 PV 无收入」：${zeroRevWithPv.map((r) => r.dir).join('、')} —— ` + '`node scripts/check-ad-slots.mjs <site> --live`；PV<50 的站先当样本波动观察。');
if (noZones.length) lines.push(`${n++}. 补 zones：${noZones.map((r) => r.dir).join('、')} —— 飞书人工表两列 → sync-ledger-manual --apply。`);
if (missingGsc.length || unverified.length) lines.push(`${n++}. 补 GSC：${[...missingGsc, ...unverified].map((r) => r.dir).join('、')} —— 建属性/点验证后 gsc-submit-sitemaps.mjs。`);
if (lowCtr.length) lines.push(`${n++}. 改低 CTR 站标题与首段：${lowCtr.slice(0, 5).map((r) => r.dir).join('、')} —— 用 5.1 的查询重写 title/description/首段，目标 CTR 翻倍。`);
if (oppRank.length) lines.push(`${n++}. 冲 4–10 名品牌词：${oppRank.slice(0, 5).map((q) => `\`${q.query}\``).join('、')} —— 补节 + 内链 + FAQ 结构。`);
if (staleSitemap.length) lines.push(`${n++}. 重提 sitemap：${staleSitemap.map((r) => r.dir).join('、')} —— gsc-submit-sitemaps.mjs --max-age 0 --site 站域名。`);
if (dTier.size) lines.push(`${n++}. D 档（${dTier.size} 站）停止投入：不扩词、不发外链；MUST NOT 删站，按 docs/不再维护站点.md 处理。`);
lines.push(`${n++}. 收入结构：若 NativeBanner CPM 显著高于 SocialBar，优先把流量导向攻略页（内链/补高意图攻略），而不是加 SocialBar。`);
lines.push('');

lines.push('## 7. GSC 28 天环比（全站）', '');
const movers = rows
  .filter((r) => r.gsc && !r.gsc.error && r.gscPrev)
  .map((r) => ({
    dir: r.dir,
    clicks: r.gsc.clicks,
    prevClicks: r.gscPrev.clicks,
    dClicks: r.gsc.clicks - r.gscPrev.clicks,
    impr: r.gsc.impressions,
    prevImpr: r.gscPrev.impressions,
    pos: r.gsc.position,
    prevPos: r.gscPrev.position,
    dPos: r.gsc.position != null && r.gscPrev.position != null ? r.gsc.position - r.gscPrev.position : null,
  }));
const topUp = [...movers].sort((a, b) => b.dClicks - a.dClicks).slice(0, 10);
const topDown = [...movers].sort((a, b) => a.dClicks - b.dClicks).slice(0, 10);
lines.push('| 站点 | 点击(本28d) | 点击(前28d) | Δ点击 | 排名(本) | 排名(前) | Δ排名 |', '|---|---:|---:|---:|---:|---:|---:|');
for (const r of topUp) lines.push(`| ↑ ${r.dir} | ${fmt(r.clicks)} | ${fmt(r.prevClicks)} | ${r.dClicks >= 0 ? '+' : ''}${fmt(r.dClicks)} | ${r.pos?.toFixed(1) ?? '—'} | ${r.prevPos?.toFixed(1) ?? '—'} | ${r.dPos == null ? '—' : (r.dPos >= 0 ? '+' : '') + r.dPos.toFixed(1)} |`);
for (const r of topDown) lines.push(`| ↓ ${r.dir} | ${fmt(r.clicks)} | ${fmt(r.prevClicks)} | ${r.dClicks >= 0 ? '+' : ''}${fmt(r.dClicks)} | ${r.pos?.toFixed(1) ?? '—'} | ${r.prevPos?.toFixed(1) ?? '—'} | ${r.dPos == null ? '—' : (r.dPos >= 0 ? '+' : '') + r.dPos.toFixed(1)} |`);
lines.push('', '> 排名是 GSC 平均排名，**数字越小越好**；Δ排名为正 = 变差。只列点击变化最大的 10 升 / 10 降。', '');

lines.push('## 8. 内容更新页观察名单（本 28d vs 前 28d）', '');
lines.push('| 页面 | 更新 | 点击(本/前) | Δ点击 | 曝光(本/前) | 排名(本/前) | Δ排名 | 结论 |', '|---|---|---:|---:|---:|---:|---:|---|');
for (const w of watchRows) {
  if (w.error) { lines.push(`| ${w.dir}${w.page} | ${w.note} | — | — | — | — | — | 不可判定 |`); continue; }
  const dC = w.cur.clicks - w.prev.clicks;
  const dP = w.cur.position != null && w.prev.position != null ? w.cur.position - w.prev.position : null;
  const verdict = dC > 0 || (dP != null && dP < -0.5) ? '回升' : dC === 0 && (dP == null || Math.abs(dP) <= 0.5) ? '持平' : '未回升';
  lines.push(`| ${w.dir}${w.page} | ${w.note} | ${fmt(w.cur.clicks)} / ${fmt(w.prev.clicks)} | ${dC >= 0 ? '+' : ''}${fmt(dC)} | ${fmt(w.cur.impressions)} / ${fmt(w.prev.impressions)} | ${w.cur.position?.toFixed(1) ?? '—'} / ${w.prev.position?.toFixed(1) ?? '—'} | ${dP == null ? '—' : (dP >= 0 ? '+' : '') + dP.toFixed(1)} | ${verdict} |`);
}
lines.push('', '> 结论按「点击增加 或 排名改善 >0.5 位」判回升；连续 4 周未回升按 D 档/观察处理。', '');

lines.push('## 附录 A：全站明细', '', '| 站点 | PV | UV | 环比 | GSC曝光 | GSC点击 | CTR | 收入 | 曝光 | eCPM | guides | zones | GSC | 档 |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|');
for (const r of sortedByPv) {
  lines.push(`| ${r.dir} | ${fmt(r.pv30)} | ${fmt(r.users30)} | ${r.pvChange == null ? '—' : r.pvChange + '%'} | ${r.gsc && !r.gsc.error ? fmt(r.gsc.impressions) : '—'} | ${r.gsc && !r.gsc.error ? fmt(r.gsc.clicks) : '—'} | ${r.gsc && !r.gsc.error && r.gsc.impressions ? pct(r.gsc.ctr) : '—'} | ${money(r.revenue30)} | ${fmt(r.adImpr)} | ${ecpm(r) == null ? '—' : money(ecpm(r))} | ${r.guides} | ${r.zones.global ? 'G' : '—'}${r.zones.guide ? 'N' : '—'} | ${r.gscState === 'siteOwner' || r.gscState === 'siteFullUser' ? '✓' : r.gscState} | ${dTier.has(r.dir) ? 'D' : ''} |`);
}
lines.push('');

const outPath = OUT || path.join(ROOT, 'logs', `weekly-report-${TODAY}.md`);
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n'));
fs.writeFileSync(outPath.replace(/\.md$/, '.json'), JSON.stringify({ generatedAt: new Date().toISOString(), window: { days: DAYS, gsc: [GSC_START, GSC_END], gscPrev: [GSC_PREV_START, GSC_PREV_END] }, totals, placement: placement?.agg ?? null, dTier: [...dTier], rows, queryRows, watchRows }, null, 2));

if (!QUIET) {
  console.log(`✅ 周报：${path.relative(ROOT, outPath)}`);
  console.log(`   站点 ${rows.length}｜PV ${fmt(totals.pv)}｜收入 ${money(totals.revenue)}｜GSC ${fmt(totals.gscImpr)} 曝光 / ${fmt(totals.gscClicks)} 点击`);
  console.log(`   问题：零收入 ${zeroRevWithPv.length}｜低CTR ${lowCtr.length}｜D档 ${dTier.size}｜sitemap 过期 ${staleSitemap.length}`);
}
