// 组合数据分析：GA4（dashboard /api/traffic）+ GSC + Adsterra → Markdown
import fs from 'node:fs';
import path from 'node:path';
import { fetchTraffic, trafficByDir } from '/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/scripts/lib/dashboard-traffic.mjs';
import { fetchAdsterra } from '/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/scripts/lib/adsterra.mjs';
import { listSites, listSitemaps, searchAnalytics, siteUrlOf } from '/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/scripts/lib/gsc.mjs';

const ROOT = '/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site';
const OUT = path.join(ROOT, 'others', 'GA4-GSC-广告数据分析-2026-12-01.md');
const CACHE = '/tmp/portfolio-analysis.json';
const DAY = 864e5;
const GSC_START = '2026-11-01';
const GSC_END = '2026-11-29';

const dirs = fs.readdirSync(ROOT).filter((d) => d.endsWith('wiki') && fs.statSync(path.join(ROOT, d)).isDirectory());

const traffic = await fetchTraffic();
const { byDir: trafficByDirMap } = trafficByDir(traffic);
const ads = await fetchAdsterra({ days: 30 });
const adByHost = ads.byDomain;

const gscSites = await listSites();
const gscByUrl = new Map(gscSites.map((s) => [s.siteUrl, s]));

function guidesCount(dir) {
  const p = path.join(ROOT, dir, 'content', 'guides');
  return fs.existsSync(p) ? fs.readdirSync(p).filter((f) => f.endsWith('.md')).length : 0;
}
function zonesFilled(dir) {
  const p = path.join(ROOT, dir, 'lib', 'adsterra-zones.ts');
  if (!fs.existsSync(p)) return { global: false, guide: false };
  const s = fs.readFileSync(p, 'utf8');
  return { global: /global:\s*\[\s*\{/.test(s), guide: /guide:\s*\[\s*\{/.test(s) };
}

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
  let sitemap = null;
  if (gs && gs.permissionLevel !== 'siteUnverifiedUser') {
    try {
      const r = await searchAnalytics(url, { startDate: GSC_START, endDate: GSC_END, dimensions: [], rowLimit: 1 });
      const row = r.rows?.[0] || { clicks: 0, impressions: 0, ctr: 0, position: null };
      gsc = { clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position };
    } catch (e) { gsc = { error: String(e.message || e).slice(0, 80) }; }
    try {
      const maps = await listSitemaps(url);
      const m = maps.find((x) => x.path === `${url}sitemap.xml`) || maps[0] || null;
      sitemap = m ? { lastSubmitted: m.lastSubmitted || null, lastDownloaded: m.lastDownloaded || null, submitted: m.contents?.[0]?.submitted ?? null, indexed: m.contents?.[0]?.indexed ?? null, warnings: m.warnings ?? null, errors: m.errors ?? null } : null;
    } catch { /* ignore */ }
  }
  rows.push({
    dir, host,
    pv30: t?.pv ?? 0, users30: t?.users ?? 0, sessions30: t?.sessions ?? 0, pvChange: t?.change ?? null,
    revenue30: ad?.revenue ?? 0, adImpr: ad?.impressions ?? 0, adClicks: ad?.clicks ?? 0,
    gsc, gscState: gs ? gs.permissionLevel : 'missing', sitemap,
    guides: guidesCount(dir), zones: zonesFilled(dir),
  });
});

// 高机会查询：按 GSC 曝光前 15 的站，拉 top queries
const topByImpr = rows.filter((r) => r.gsc && !r.gsc.error && r.gsc.impressions > 0).sort((a, b) => b.gsc.impressions - a.gsc.impressions).slice(0, 15);
const queryRows = [];
for (const r of topByImpr) {
  const url = siteUrlOf(r.host);
  try {
    const q = await searchAnalytics(url, { startDate: GSC_START, endDate: GSC_END, dimensions: ['query'], rowLimit: 25 });
    for (const row of q.rows || []) {
      queryRows.push({ site: r.host, query: row.keys[0], clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position });
    }
  } catch { /* ignore */ }
}

// 汇总
const totals = rows.reduce((a, r) => {
  a.pv += r.pv30; a.users += r.users30; a.revenue += r.revenue30; a.adImpr += r.adImpr; a.adClicks += r.adClicks;
  if (r.gsc && !r.gsc.error) { a.gscClicks += r.gsc.clicks; a.gscImpr += r.gsc.impressions; }
  return a;
}, { pv: 0, users: 0, revenue: 0, adImpr: 0, adClicks: 0, gscClicks: 0, gscImpr: 0 });

const sortedByRev = [...rows].sort((a, b) => b.revenue30 - a.revenue30);
const sortedByPv = [...rows].sort((a, b) => b.pv30 - a.pv30);
const top5Rev = sortedByRev.slice(0, 5).reduce((n, r) => n + r.revenue30, 0);
const revenueShareTop5 = totals.revenue ? top5Rev / totals.revenue : 0;

const zeroRevWithPv = rows.filter((r) => r.pv30 >= 20 && r.revenue30 === 0);
const noAdZones = rows.filter((r) => !r.zones.global || !r.zones.guide);
const unverified = rows.filter((r) => r.gscState === 'siteUnverifiedUser');
const missingGsc = rows.filter((r) => r.gscState === 'missing');
const imprNoClicks = rows.filter((r) => r.gsc && !r.gsc.error && r.gsc.impressions >= 200 && r.gsc.clicks === 0);
const lowCtr = rows.filter((r) => r.gsc && !r.gsc.error && r.gsc.impressions >= 500 && r.gsc.ctr < 0.01);
const lowPv = rows.filter((r) => r.pv30 < 50);
const noTraffic = rows.filter((r) => r.pv30 === 0);

// 高机会查询：曝光≥200 且 CTR<2%，或排名 4-10 且曝光≥200
const oppCtr = queryRows.filter((q) => q.impressions >= 200 && q.ctr < 0.02).sort((a, b) => b.impressions - a.impressions).slice(0, 25);
const oppRank = queryRows.filter((q) => q.position >= 4 && q.position <= 10 && q.impressions >= 200).sort((a, b) => b.impressions - a.impressions).slice(0, 25);

fs.writeFileSync(CACHE, JSON.stringify({ generatedAt: new Date().toISOString(), window: { gsc: [GSC_START, GSC_END], ads: ads.window }, totals, revenueShareTop5, rows, queryRows }, null, 2));

const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', { maximumFractionDigits: d });
const pct = (x) => `${(x * 100).toFixed(1)}%`;
const money = (x) => `$${Number(x).toFixed(2)}`;
const rpm = (r) => (r.pv30 ? (r.revenue30 / r.pv30) * 1000 : null);
const ecpm = (r) => (r.adImpr ? (r.revenue30 / r.adImpr) * 1000 : null);

const lines = [];
lines.push('# GA4 / GSC / Adsterra 数据分析（截至 2026-12-01）', '');
lines.push('> 数据源：GA4（dashboard `/api/traffic`，近 30 天）、GSC Search Analytics（2026-11-01 ~ 11-29）、Adsterra Publisher API（近 30 天，$）。');
lines.push('> 口径：PV/UV 取 GA4；点击/曝光取 GSC 与 Adsterra 各自口径，不可相加；RPM = 广告收入 ÷ PV × 1000；eCPM = 收入 ÷ 广告曝光 × 1000。');
lines.push('> 站点数：V1 目录 ' + rows.length + ' 个；GA4 有数据的 ' + rows.filter((r) => r.pv30 > 0).length + ' 个。', '');

lines.push('## 1. 组合总览', '', '| 指标 | 数值 |', '|---|---:|');
lines.push(`| 站点数 | ${rows.length} |`);
lines.push(`| PV30 合计 | ${fmt(totals.pv)} |`);
lines.push(`| UV30 合计 | ${fmt(totals.users)} |`);
lines.push(`| Adsterra 收入（30 天） | ${money(totals.revenue)} |`);
lines.push(`| Adsterra 曝光 / 点击 | ${fmt(totals.adImpr)} / ${fmt(totals.adClicks)} |`);
lines.push(`| 广告 CTR | ${totals.adImpr ? pct(totals.adClicks / totals.adImpr) : '—'} |`);
lines.push(`| 组合 RPM | ${totals.pv ? money((totals.revenue / totals.pv) * 1000) : '—'} |`);
lines.push(`| GSC 点击 / 曝光（28 天） | ${fmt(totals.gscClicks)} / ${fmt(totals.gscImpr)} |`);
lines.push(`| GSC CTR | ${totals.gscImpr ? pct(totals.gscClicks / totals.gscImpr) : '—'} |`);
lines.push(`| 收入 Top5 占比 | ${pct(revenueShareTop5)} |`, '');

lines.push('## 2. 流量 Top 15（GA4）', '', '| 站点 | PV30 | UV30 | 环比 | GSC 曝光 | GSC 点击 | 收入30 | RPM |', '|---|---:|---:|---:|---:|---:|---:|---:|');
for (const r of sortedByPv.slice(0, 15)) {
  lines.push(`| ${r.dir} | ${fmt(r.pv30)} | ${fmt(r.users30)} | ${r.pvChange == null ? '—' : r.pvChange + '%'} | ${r.gsc && !r.gsc.error ? fmt(r.gsc.impressions) : '—'} | ${r.gsc && !r.gsc.error ? fmt(r.gsc.clicks) : '—'} | ${money(r.revenue30)} | ${rpm(r) == null ? '—' : money(rpm(r))} |`);
}
lines.push('');

lines.push('## 3. 收入 Top 15（Adsterra）', '', '| 站点 | 收入30 | 广告曝光 | 点击 | eCPM | CTR | PV30 | RPM |', '|---|---:|---:|---:|---:|---:|---:|---:|');
for (const r of sortedByRev.slice(0, 15)) {
  lines.push(`| ${r.dir} | ${money(r.revenue30)} | ${fmt(r.adImpr)} | ${fmt(r.adClicks)} | ${ecpm(r) == null ? '—' : money(ecpm(r))} | ${r.adImpr ? pct(r.adClicks / r.adImpr) : '—'} | ${fmt(r.pv30)} | ${rpm(r) == null ? '—' : money(rpm(r))} |`);
}
lines.push('');

lines.push('## 4. 问题与缺口', '');
lines.push(`### 4.1 有 PV 但零广告收入（≥20 PV）：${zeroRevWithPv.length} 站`, '');
if (zeroRevWithPv.length) { lines.push('| 站点 | PV30 | 广告曝光 | zones |', '|---|---:|---:|---|'); for (const r of zeroRevWithPv.sort((a,b)=>b.pv30-a.pv30).slice(0,30)) lines.push(`| ${r.dir} | ${fmt(r.pv30)} | ${fmt(r.adImpr)} | ${r.zones.global ? 'G' : '—'}${r.zones.guide ? 'N' : '—'} |`); } else lines.push('无。');
lines.push('');
lines.push(`### 4.2 zones 未配齐：${noAdZones.length} 站`, '');
if (noAdZones.length) lines.push(noAdZones.map((r) => r.dir).join('、')); else lines.push('无。');
lines.push('');
lines.push(`### 4.3 GSC 属性缺失 / 未验证：${missingGsc.length + unverified.length} 站`, '');
if (missingGsc.length) lines.push(`- 缺失：${missingGsc.map((r) => r.dir).join('、')}`);
if (unverified.length) lines.push(`- 未验证：${unverified.map((r) => r.dir).join('、')}`);
if (!missingGsc.length && !unverified.length) lines.push('无。');
lines.push('');
lines.push(`### 4.4 有 GSC 曝光但 0 点击（曝光≥200）：${imprNoClicks.length} 站`, '');
if (imprNoClicks.length) { lines.push('| 站点 | 曝光 | 平均排名 |', '|---|---:|---:|'); for (const r of imprNoClicks.sort((a,b)=>b.gsc.impressions-a.gsc.impressions)) lines.push(`| ${r.dir} | ${fmt(r.gsc.impressions)} | ${r.gsc.position?.toFixed(1) ?? '—'} |`); } else lines.push('无。');
lines.push('');
lines.push(`### 4.5 低 CTR（曝光≥500，CTR<1%）：${lowCtr.length} 站`, '');
if (lowCtr.length) { lines.push('| 站点 | 曝光 | 点击 | CTR | 平均排名 |', '|---|---:|---:|---:|---:|'); for (const r of lowCtr.sort((a,b)=>b.gsc.impressions-a.gsc.impressions)) lines.push(`| ${r.dir} | ${fmt(r.gsc.impressions)} | ${fmt(r.gsc.clicks)} | ${pct(r.gsc.ctr)} | ${r.gsc.position?.toFixed(1) ?? '—'} |`); } else lines.push('无。');
lines.push('');

lines.push('## 5. GSC 高机会查询', '');
lines.push('### 5.1 高曝光低 CTR（曝光≥200，CTR<2%）', '', '| 站点 | 查询 | 曝光 | 点击 | CTR | 排名 |', '|---|---|---:|---:|---:|---:|');
for (const q of oppCtr) lines.push(`| ${q.site} | ${q.query.replace(/\|/g, '\\|')} | ${fmt(q.impressions)} | ${fmt(q.clicks)} | ${pct(q.ctr)} | ${q.position.toFixed(1)} |`);
if (!oppCtr.length) lines.push('| — | 无 | — | — | — | — |');
lines.push('');
lines.push('### 5.2 排名 4–10（只差一点进前三，曝光≥200）', '', '| 站点 | 查询 | 曝光 | 点击 | CTR | 排名 |', '|---|---|---:|---:|---:|---:|');
for (const q of oppRank) lines.push(`| ${q.site} | ${q.query.replace(/\|/g, '\\|')} | ${fmt(q.impressions)} | ${fmt(q.clicks)} | ${pct(q.ctr)} | ${q.position.toFixed(1)} |`);
if (!oppRank.length) lines.push('| — | 无 | — | — | — | — |');
lines.push('');

lines.push('## 6. 站点分层（PV30）', '');
const buckets = [
  { k: '0 流量', f: (r) => r.pv30 === 0 },
  { k: '1–49', f: (r) => r.pv30 >= 1 && r.pv30 < 50 },
  { k: '50–199', f: (r) => r.pv30 >= 50 && r.pv30 < 200 },
  { k: '200–999', f: (r) => r.pv30 >= 200 && r.pv30 < 1000 },
  { k: '1000+', f: (r) => r.pv30 >= 1000 },
];
lines.push('| 区间 | 站点数 | 收入合计 | 代表站 |', '|---|---:|---:|---|');
for (const b of buckets) {
  const rs = rows.filter(b.f);
  const rev = rs.reduce((n, r) => n + r.revenue30, 0);
  const rep = rs.sort((a, b2) => b2.pv30 - a.pv30).slice(0, 3).map((r) => r.dir).join('、') || '—';
  lines.push(`| ${b.k} | ${rs.length} | ${money(rev)} | ${rep} |`);
}
lines.push('');

lines.push('## 7. 建议（按优先级）', '');
lines.push('1. **先修“有 PV 无收入”的站**：4.1 表里的站 PV 已过 20，广告没跑起来是纯漏损；逐个确认 zones 是否已写、是否部署、`check-ad-slots --live` 是否通过。');
lines.push('2. **把 CTR 当第一优化项**：4.5 与 5.1 的站/词曝光不小但点击很低，优先改 title/description（前 60/155 字符）和首段直答；排名 4–10 的词（5.2）用补节/加内链冲前三，比新开站便宜。');
lines.push('3. **收入高度集中**：Top5 占比 ' + pct(revenueShareTop5) + '，单站波动会直接反映到总收入；对 Top5 站做“防掉排名”巡检（GSC 点击周环比、核心词排名），比继续铺量更影响现金流。');
lines.push('4. **零流量站分层处理**：PV=0 的站先查收录（GSC 属性、sitemap 下载、canonical），D+30 仍 0 的按策略标观察、不扩词；MUST NOT 删站。');
lines.push('5. **广告 eCPM 差异**：同一 Adsterra 账号下 eCPM 差很多时，优先检查低 eCPM 站的广告位是否只在 guide 页、是否被 AdBlock 比例高的流量主导；不要靠加更多广告位解决。');
lines.push('6. **GSC 缺口清零**：属性缺失/未验证的站按 4.3 逐个补；sitemap lastDownloaded 超过 14 天的站重新提交（`scripts/gsc-submit-sitemaps.mjs --max-age 0 --site <host>`）。');
lines.push('7. **数据口径固定下来**：PV 只看 GA4、点击/曝光分开看 GSC 与 Adsterra，MUST NOT 混用；周报按本文件的口径复用，避免“同一指标两个数”。');
lines.push('');

lines.push('## 附录 A：全站明细', '', '| 站点 | PV30 | UV30 | 环比 | GSC曝光 | GSC点击 | GSC CTR | 收入30 | 广告曝光 | eCPM | guides | zones | GSC属性 |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|');
for (const r of sortedByPv) {
  lines.push(`| ${r.dir} | ${fmt(r.pv30)} | ${fmt(r.users30)} | ${r.pvChange == null ? '—' : r.pvChange + '%'} | ${r.gsc && !r.gsc.error ? fmt(r.gsc.impressions) : '—'} | ${r.gsc && !r.gsc.error ? fmt(r.gsc.clicks) : '—'} | ${r.gsc && !r.gsc.error && r.gsc.impressions ? pct(r.gsc.ctr) : '—'} | ${money(r.revenue30)} | ${fmt(r.adImpr)} | ${ecpm(r) == null ? '—' : money(ecpm(r))} | ${r.guides} | ${r.zones.global ? 'G' : '—'}${r.zones.guide ? 'N' : '—'} | ${r.gscState === 'siteOwner' || r.gscState === 'siteFullUser' ? '✓' : r.gscState} |`);
}
lines.push('');
lines.push('> 数据快照：`/tmp/portfolio-analysis.json`（机器可读，含 queryRows）。');
lines.push('');

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join('\n'));
console.log('written', OUT, 'rows', rows.length, 'queries', queryRows.length);
