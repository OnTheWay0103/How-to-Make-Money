// 站点生命周期分类：长期型 / 稳定长尾 / 周期型 / 新站观察 / D档
import fs from 'node:fs';

const gsc = JSON.parse(fs.readFileSync('/tmp/gsc-monthly.json', 'utf8'));
const weekly = JSON.parse(fs.readFileSync('/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/logs/weekly-report-2026-12-01.json', 'utf8'));
const wByDir = new Map(weekly.rows.map((r) => [r.dir, r]));

// lifecycle 报告里的上线日/分级
const lc = fs.readFileSync('/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/logs/lifecycle-report.md', 'utf8');
const lcByDir = new Map();
for (const line of lc.split('\n')) {
  const m = line.match(/^\|\s*([a-z0-9]+wiki)\s*\|\s*(\d{4}-\d{2}-\d{2})\s*\|\s*(\d+)\s*\|/);
  if (m) lcByDir.set(m[1], { launch: m[2], days: Number(m[3]) });
}

const rows = [];
for (const g of gsc) {
  if (g.error) continue;
  const ms = g.ms.filter((m) => g.months[m].impressions > 0 || g.months[m].clicks > 0);
  if (!ms.length) continue;
  const first = ms[0], last = ms[ms.length - 1];
  const lastC = g.months[last].clicks;
  const prev = ms.length >= 2 ? ms[ms.length - 2] : null;
  const prevC = prev ? g.months[prev].clicks : 0;
  const w = wByDir.get(g.dir) || {};
  const l = lcByDir.get(g.dir) || {};
  const peak = g.peakC, peakMonth = g.peakMonth;
  const peakIdx = ms.indexOf(peakMonth);
  const monthsSincePeak = peakIdx >= 0 ? ms.length - 1 - peakIdx : null;
  const sustained = ms.filter((m) => g.months[m].clicks >= peak * 0.3).length;
  rows.push({
    dir: g.dir, first, last, peak, peakMonth, lastC, prevC,
    ratio: peak ? lastC / peak : 0,
    trend: prevC ? lastC / prevC : null,
    monthsSincePeak, sustained, months: ms.length,
    pv30: w.pv30 ?? 0, revenue30: w.revenue30 ?? 0, guides: w.guides ?? 0,
    launch: l.launch || null, ageDays: l.days ?? null,
    series: ms.map((m) => `${m.slice(5)}:${g.months[m].clicks}`).join(' '),
  });
}

const D = new Set(['bombananawiki','beastreincarnationwiki','graphitewiki','minegeonwiki','dwarfdelvewiki','crimsonmoonwiki','doloctownwiki','welcomeelderfieldwiki']);
function classify(r) {
  if (D.has(r.dir)) return '已止损(D档)';
  // 新站：上线不足 90 天，或有效数据不足 3 个月
  if (r.ageDays != null && r.ageDays < 90) return '新站观察';
  if (r.months < 3) return '新站观察';
  const stableOrUp = (r.trend == null || r.trend >= 0.95) && r.lastC >= 100;
  // 长期投入：上线≥90天、至少3个月数据、当前 PV≥300 或 点击≥100，且近两月企稳/上升或保持峰值45%以上
  if ((r.pv30 >= 300 || r.lastC >= 100) && r.lastC >= 100 && (stableOrUp || r.ratio >= 0.45)) return '长期投入';
  // 低维护长尾：仍有量，但在下降或占比低
  if (r.lastC >= 100) return '低维护长尾';
  // 周期型：峰值已过，当前 <100
  if (r.lastC < 100 && r.peak >= 100) {
    if (r.ratio >= 0.5 && (r.trend == null || r.trend >= 0.9)) return '低流量长尾';
    return '周期型(基本归零)';
  }
  return '低流量观察';
}
for (const r of rows) r.klass = classify(r);

const order = ['长期投入', '低维护长尾', '新站观察', '周期型(基本归零)', '低流量长尾', '低流量观察', '已止损(D档)'];
for (const k of order) {
  const list = rows.filter((r) => r.klass === k).sort((a, b) => b.lastC - a.lastC);
  console.log(`\n===== ${k}（${list.length}）`);
  for (const r of list) {
    console.log(`${r.dir.padEnd(32)} peak ${String(r.peak).padStart(5)}(${r.peakMonth.slice(5)}) last ${String(r.lastC).padStart(4)} prev ${String(r.prevC).padStart(4)} ratio ${(r.ratio * 100).toFixed(0)}% trend ${r.trend ? (r.trend * 100).toFixed(0) + '%' : '—'} PV ${String(r.pv30).padStart(4)} $${r.revenue30.toFixed(2)} guides ${String(r.guides).padStart(2)} age ${r.ageDays ?? '—'}  ${r.series}`);
  }
}
fs.writeFileSync('/tmp/site-lifecycle-class.json', JSON.stringify(rows, null, 2));
