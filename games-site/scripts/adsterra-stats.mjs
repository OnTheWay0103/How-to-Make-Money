#!/usr/bin/env node
/**
 * adsterra-stats.mjs — pull read-only revenue / impression stats from the
 * Adsterra Publisher API and write a markdown report.
 *
 * Usage:
 *   node scripts/adsterra-stats.mjs              # last 30 days
 *   node scripts/adsterra-stats.mjs --days 7     # last 7 days
 *   node scripts/adsterra-stats.mjs --json       # also print raw JSON
 *
 * Token: ADSTERRA_API_KEY in the environment, or in adsterra/.env.
 * API is GET-only: https://api3.adsterratools.com/publisher
 * 取数细节（数字 ID → 域名映射、366 天分片）见 scripts/lib/adsterra.mjs。
 *
 * Output:
 *   .agent/adsterra-report.md
 *   .agent/adsterra-raw.json          （报告区间）
 *   .agent/adsterra-cumulative.json   （自 2026-09-01 起的累计，供生命周期分级用）
 */
import fs from 'fs';
import path from 'path';
import { fetchAdsterra, sumStats, CUMULATIVE_SINCE } from './lib/adsterra.mjs';

const REPO = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
};

const DAYS = Math.max(1, parseInt(opt('--days', '30'), 10) || 30);
const OUT_DIR = path.join(REPO, '.agent');

const money = (n) => `$${n.toFixed(2)}`;
const pct = (n) => `${n.toFixed(2)}%`;

async function main() {
  const { domains, byDomain, cumulativeByDomain, window, cumulative } =
    await fetchAdsterra({ days: DAYS });
  console.log(`拉取 ${window.start} → ${window.finish} 的 Adsterra 数据…`);

  const rows = [...byDomain.entries()]
    .map(([domain, r]) => ({
      domain,
      ...r,
      ctr: r.impressions > 0 ? (r.clicks / r.impressions) * 100 : 0,
      cpm: r.impressions > 0 ? (r.revenue / r.impressions) * 1000 : 0,
    }))
    .sort((a, b) => b.revenue - a.revenue || b.impressions - a.impressions);

  const totals = sumStats(byDomain);
  const totalCtr = totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : 0;
  const totalCpm = totals.impressions > 0 ? (totals.revenue / totals.impressions) * 1000 : 0;
  const cumTotals = sumStats(cumulativeByDomain);

  const md = [
    '# Adsterra 收益报告',
    '',
    `- 统计区间：**${window.start} → ${window.finish}**（${window.days} 天）`,
    `- 生成时间：${new Date().toISOString()}`,
    `- 已登记域名：${domains.length} 个，区间内有数据：${rows.length} 个`,
    '',
    '## 汇总',
    '',
    '| 指标 | 数值 |',
    '|---|---|',
    `| 曝光 | ${totals.impressions.toLocaleString('en-US')} |`,
    `| 点击 | ${totals.clicks.toLocaleString('en-US')} |`,
    `| CTR | ${pct(totalCtr)} |`,
    `| CPM | ${money(totalCpm)} |`,
    `| 收入 | **${money(totals.revenue)}** |`,
    '',
    `累计（${cumulative.since} → ${cumulative.finish}）：曝光 ${cumTotals.impressions.toLocaleString(
      'en-US',
    )}、点击 ${cumTotals.clicks.toLocaleString('en-US')}、收入 **${money(cumTotals.revenue)}**。`,
    '',
    '## 按域名',
    '',
  ];

  if (rows.length === 0) {
    md.push('_该区间没有统计数据。新接入的广告位通常需要几小时到一天才开始产生曝光。_');
  } else {
    md.push(
      '| 域名 | 曝光 | 点击 | CTR | CPM | 收入 |',
      '|---|---:|---:|---:|---:|---:|',
      ...rows.map(
        (r) =>
          `| ${r.domain} | ${r.impressions.toLocaleString('en-US')} | ${r.clicks.toLocaleString(
            'en-US',
          )} | ${pct(r.ctr)} | ${money(r.cpm)} | ${money(r.revenue)} |`,
      ),
    );
  }

  md.push('', '## 已登记域名清单', '');
  if (domains.length === 0) {
    md.push('_无_');
  } else {
    for (const d of domains) {
      const name = d.title || d.domain || d.name || d.url || JSON.stringify(d);
      const status = d.status || d.state || d.published;
      md.push(`- \`${name}\`${status !== undefined ? ` — ${status}` : ''}`);
    }
  }

  md.push(
    '',
    '## 对账提示',
    '',
    '- 只有 `<site>/lib/adsterra-zones.ts` 里配了代码的位才会上线（代码来自飞书「站点台账(人工)」两列）。',
    '- 域名有曝光但报表为 0，先确认该站是否已部署含广告代码的版本。',
    '- Adsterra 实测 **2026-10-05** 之前没有数据；更早的区间查回来是空，不是接口出错。',
    '',
  );

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'adsterra-report.md'), md.join('\n'));
  fs.writeFileSync(
    path.join(OUT_DIR, 'adsterra-raw.json'),
    JSON.stringify(
      {
        range: { start: window.start, finish: window.finish, days: window.days },
        domains,
        stats: [...byDomain.entries()].map(([domain, v]) => ({ domain, ...v })),
      },
      null,
      2,
    ),
  );
  fs.writeFileSync(
    path.join(OUT_DIR, 'adsterra-cumulative.json'),
    JSON.stringify(
      {
        since: cumulative.since,
        finish: cumulative.finish,
        chunks: cumulative.chunks,
        totals: cumTotals,
        byDomain: [...cumulativeByDomain.entries()]
          .map(([domain, v]) => ({ domain, ...v }))
          .sort((a, b) => b.revenue - a.revenue || b.impressions - a.impressions),
      },
      null,
      2,
    ),
  );

  console.log(
    `区间：曝光 ${totals.impressions} / 点击 ${totals.clicks} / 收入 ${money(totals.revenue)}`,
  );
  console.log(
    `累计（${CUMULATIVE_SINCE} 起）：曝光 ${cumTotals.impressions} / 收入 ${money(cumTotals.revenue)}`,
  );
  console.log('已写入 .agent/adsterra-report.md、adsterra-raw.json、adsterra-cumulative.json');
  if (flag('--json')) console.log(JSON.stringify({ totals, cumTotals, rows }, null, 2));
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
