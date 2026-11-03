#!/usr/bin/env node
/**
 * 站点生命周期分级：A 加码 / B 维持 / C 观察中 / D 不再维护。
 *
 *   规则文档：docs/STRATEGY-生命周期与止损.md
 *   数据来源：dashboard `/api/traffic`（30 天 GA4）+ 当月站点台账（表名 = `站点台账` + 年月）
 *   输出：    .agent/lifecycle-report.md
 *   可选：    --apply 把分级写回台账的「生命周期状态」字段
 *
 * 用法：
 *   node scripts/lifecycle-report.mjs            # 只生成报告
 *   node scripts/lifecycle-report.mjs --apply    # 报告 + 回写分级
 *   node scripts/lifecycle-report.mjs --month 2026-10
 *   node scripts/lifecycle-report.mjs --table tblXXXX
 *
 * 分级口径（2026-10-25 定，2026-11-03 加条件 B）：
 *   加码      PV(30d) ≥ 300，或 PV ≥ 100 且环比 ≥ +50%
 *   维持      50 ≤ PV < 300（且未触发加码）
 *   观察中    其余低流量站（含上线不足 90 天、或环比在回升的）
 *   不再维护  满足**任一**止损条件：
 *              条件 A  PV < 50 且上线 ≥ 90 天 且环比 < +30%
 *              条件 B  PV < 50 且**广告位上线** ≥ 60 天 且累计营收 = 0
 *   不可判定   台账和 dashboard 都没有上线日
 *
 * 条件 B 的计时从**广告位上线日**算（`.agent/adsterra-state.json` 的 `deployedAt`），
 * 不是站上线日。原因见 docs/STRATEGY-数据接口接入.md 5.2：接广告之前那段日子，
 * 站点根本没有「赚钱的机会」，拿它算零收入是数错时间。
 * 广告位还没上线的站 adDays = null，条件 B 直接不判（无广告 ≠ 广告白挂）。
 *
 * 归档动作只是「停止投入 + 标记不再维护」，不删站、不改任何代码。
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fetchTraffic, trafficByDir } from './lib/dashboard-traffic.mjs';
import { fetchAdsterra, siteDirToHost, CUMULATIVE_SINCE } from './lib/adsterra.mjs';
import { resolveLedgerTable, siteDirOf } from './lib/month-ledger.mjs';

const REPO = path.resolve(import.meta.dirname, '..');

const APPLY = process.argv.includes('--apply');
const BASE_TOKEN = opt('--base', 'Zl7cb6Bz9ajsPdsQRbRci1QZnkg');
const TABLE_ARG = opt('--table', null);
const MONTH = opt('--month', null);
const OUT = path.join(REPO, '.agent', 'lifecycle-report.md');

const GRADES = ['加码', '维持', '观察中', '不再维护'];
const UNDECIDABLE = '不可判定';

function opt(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

function lark(args) {
  const out = execFileSync('lark-cli', args, {
    cwd: REPO,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  const parsed = JSON.parse(out);
  if (!parsed.ok) {
    throw new Error(`lark-cli ${args.slice(0, 2).join(' ')} 失败：${JSON.stringify(parsed.error)}`);
  }
  return parsed.data;
}

function listLedger(tableId) {
  const rows = [];
  let offset = 0;
  for (;;) {
    const data = lark([
      'base',
      '+record-list',
      '--base-token',
      BASE_TOKEN,
      '--table-id',
      tableId,
      '--format',
      'json',
      '--limit',
      '200',
      '--offset',
      String(offset),
    ]);
    const cols = data.fields;
    const iSite = cols.indexOf('站点');
    const iLaunch = cols.indexOf('上线日');
    const iGrade = cols.indexOf('生命周期状态');
    if (iSite === -1) throw new Error('站点台账缺少「站点」字段');

    data.data.forEach((cells, i) => {
      const rawGrade = iGrade === -1 ? null : cells[iGrade];
      rows.push({
        recordId: data.record_id_list[i],
        site: String(cells[iSite] ?? '').trim(),
        launchAt: cells[iLaunch] ?? null,
        // 单选字段读回来是数组，取第一个值
        grade: Array.isArray(rawGrade) ? (rawGrade[0] ?? null) : rawGrade,
      });
    });

    if (!data.has_more || data.data.length === 0) break;
    offset += data.data.length;
  }
  return rows;
}

const dayOf = (iso) => {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
};

const DAY = 86_400_000;
const today = new Date();

/**
 * 广告位上线日：`.agent/adsterra-state.json` 里该站第一个位的 `deployedAt`。
 * 没有记录的站返回 null（广告还没上线，条件 B 不判）。
 */
function loadAdStart(byDir) {
  const file = path.join(REPO, '.agent', 'adsterra-state.json');
  if (!fs.existsSync(file)) return { byDir, error: `缺少 ${path.relative(REPO, file)}` };
  try {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [dir, zones] of Object.entries(raw)) {
      const dates = Object.values(zones ?? {})
        .map((z) => z?.deployedAt)
        .filter(Boolean)
        .sort();
      if (dates.length === 0) continue;
      const d = new Date(dates[0]);
      if (!Number.isNaN(d.getTime())) byDir.set(dir, d);
    }
    return { byDir, error: null };
  } catch (err) {
    return { byDir, error: `解析 ${path.relative(REPO, file)} 失败：${err.message}` };
  }
}

function classify({ pv, change, launch, adDays, cumRevenue }) {
  if (!launch) return { grade: UNDECIDABLE, reason: '无上线日，无法判断所处阶段' };
  const days = Math.floor((today - launch) / DAY);
  const chg = change ?? 0;

  if (pv >= 300) return { grade: '加码', reason: `PV ${pv} ≥ 300` };
  if (pv >= 100 && chg >= 50) return { grade: '加码', reason: `PV ${pv} ≥ 100 且环比 +${chg}%` };
  if (pv >= 50) return { grade: '维持', reason: `PV ${pv} 在 50–299` };
  // 回升中的站先保住 —— 与条件 A 一直以来的处理一致（止损不该砍正在起来的站）。
  if (chg >= 30) return { grade: '观察中', reason: `PV ${pv} 低但环比 +${chg}% 在回升` };

  // 条件 B：广告真挂了 60 天还是一分钱没有。放在「上线 < 90 天」之前，
  // 因为它的时钟是广告位上线日（可能比站上线日晚很多）。
  if (adDays != null && adDays >= 60 && cumRevenue === 0) {
    return {
      grade: '不再维护',
      condition: 'B',
      reason: `广告上线 ${adDays} 天 ≥ 60、累计营收 $0（条件 B）`,
    };
  }

  if (days < 90) return { grade: '观察中', reason: `上线 ${days} 天 < 90 天` };
  return {
    grade: '不再维护',
    condition: 'A',
    reason: `PV ${pv} < 50、上线 ${days} 天 ≥ 90、环比 ${chg}% < +30%（条件 A）`,
  };
}

/* ─── main ────────────────────────────────────────────────────────── */

const ledgerTable = resolveLedgerTable({
  base: BASE_TOKEN,
  table: TABLE_ARG,
  month: MONTH,
  cwd: REPO,
});
const TABLE_ID = ledgerTable.id;

const traffic = fetchTraffic();
const { byDir } = trafficByDir(traffic);
const ledger = listLedger(TABLE_ID);

// 营收与广告位上线日都是条件 B 的输入。任一项取不到 → B 本轮不判，
// 按「不可判定」处理（MUST NOT 当成 0 收入去止损）。
const adStarts = new Map();
const warnings = [];
const adStartState = loadAdStart(adStarts);
if (adStartState.error) warnings.push(adStartState.error);

let cumulativeByHost = new Map();
let revenueJudgeable = false;
try {
  const ad = await fetchAdsterra();
  const coveredDays = Math.floor((today - new Date(`${CUMULATIVE_SINCE}T00:00:00Z`)) / DAY);
  if (coveredDays >= 60) {
    cumulativeByHost = ad.cumulativeByDomain;
    revenueJudgeable = true;
  } else {
    warnings.push(
      `累计营收只覆盖 ${coveredDays} 天（${CUMULATIVE_SINCE} 起），不足 60 天`,
    );
  }
} catch (err) {
  warnings.push(`Adsterra 取数失败：${err.message.split('\n')[0]}`);
}
if (!revenueJudgeable || adStarts.size === 0) {
  console.warn(
    `⚠️ 条件 B 本轮不判：${warnings.join('；') || '缺广告位上线日'}`,
  );
}

const rows = [];
for (const [dir, t] of byDir) {
  const rec = ledger.find((r) => siteDirOf(r.site) === dir);
  const launchFrom = rec?.launchAt ? '台账' : t.createdAt ? 'git 首提交' : null;
  const launch = dayOf(rec?.launchAt ?? t.createdAt);

  const adStart = adStarts.get(dir) ?? null;
  const adDays = adStart ? Math.floor((today - adStart) / DAY) : null;
  // 取不到数时保持 null → 条件 B 不判（MUST NOT 把「不可判定」当 0 收入）。
  const cumRevenue = revenueJudgeable
    ? Math.round((cumulativeByHost.get(siteDirToHost(dir))?.revenue ?? 0) * 100) / 100
    : null;

  const { grade, reason, condition } = classify({
    pv: t.pv,
    change: t.change,
    launch,
    adDays,
    cumRevenue,
  });
  const days = launch ? Math.floor((today - launch) / DAY) : null;

  rows.push({
    dir,
    name: t.name,
    launch,
    launchFrom,
    days,
    adStart,
    adDays,
    cumRevenue,
    pv: t.pv,
    change: t.change,
    grade,
    condition: condition ?? null,
    reason,
    recordId: rec?.recordId ?? null,
    prevGrade: rec?.grade ?? null,
  });
}

const unledgered = [...byDir.keys()].filter((dir) => !ledger.some((r) => siteDirOf(r.site) === dir));

const order = { 加码: 0, 维持: 1, 观察中: 2, [UNDECIDABLE]: 3, 不再维护: 4 };
rows.sort((a, b) => (order[a.grade] ?? 9) - (order[b.grade] ?? 9) || b.pv - a.pv);

const counts = Object.fromEntries([...GRADES, UNDECIDABLE].map((g) => [g, 0]));
for (const r of rows) counts[r.grade] += 1;

const fmtDate = (d) => (d ? d.toISOString().slice(0, 10) : '—');
const fmtChg = (c) => (c == null ? '—' : `${c > 0 ? '+' : ''}${c}%`);

const md = [];
md.push('# 站点生命周期报告');
md.push('');
md.push(`生成时间：${today.toISOString().slice(0, 16).replace('T', ' ')} UTC`);
md.push(`数据源：\`${traffic.host}/api/traffic\`（近 30 天 GA4）+ 台账「${ledgerTable.name}」（上线日）`);
md.push(`规则：\`docs/STRATEGY-生命周期与止损.md\``);
md.push('');
md.push(
  `总计 **${rows.length}** 站，PV(30d) 合计 **${rows.reduce((s, r) => s + r.pv, 0).toLocaleString()}**。`,
);
md.push('');
md.push('| 分级 | 站点数 | 含义 |');
md.push('|---|---:|---|');
md.push(`| 加码 | ${counts['加码']} | 值得继续投入内容/外链 |`);
md.push(`| 维持 | ${counts['维持']} | 按节奏更新，不加码 |`);
md.push(`| 观察中 | ${counts['观察中']} | 还在 90 天窗口内或数据在回升 |`);
md.push(`| 不再维护 | ${counts['不再维护']} | 停止投入、台账标记，不删站 |`);
md.push(`| ${UNDECIDABLE} | ${counts[UNDECIDABLE]} | 缺上线日，补数据后重跑 |`);
md.push('');

md.push('## 全部分级');
md.push('');
md.push('| 站点 | 上线日 | 天数 | 广告天数 | PV(30d) | 环比 | 累计营收 | 分级 | 依据 |');
md.push('|---|---|---:|---:|---:|---:|---:|---|---|');
for (const r of rows) {
  md.push(
    `| ${r.dir} | ${fmtDate(r.launch)}${r.launchFrom === 'git 首提交' ? '*' : ''} | ${r.days ?? '—'} | ${r.adDays ?? '—'} | ${r.pv} | ${fmtChg(r.change)} | ${r.cumRevenue == null ? '—' : `$${r.cumRevenue.toFixed(2)}`} | ${r.grade} | ${r.reason} |`,
  );
}
md.push('');
if (rows.some((r) => r.launchFrom === 'git 首提交')) {
  md.push('\\* 台账未填上线日，暂用 git 首次提交日代替；补进台账后重跑即可。');
  md.push('');
}

const d = rows.filter((r) => r.grade === '不再维护');
md.push('## 不再维护（止损）');
md.push('');
if (d.length === 0) {
  md.push('本轮没有站点触及止损线。');
} else {
  md.push('动作：**停止投入（不再新增攻略、不再接广告、不再扩关键词）**，台账 `生命周期状态` 置为 `不再维护`。');
  md.push('站点保持在线、代码不动；若后续 30 天环比回到 +30% 以上，下轮会自动降回 `观察中`。');
  md.push('');
  for (const r of d) {
    const cond = r.condition ? `（条件 ${r.condition}）` : '';
    md.push(
      `- **${r.dir}** — PV ${r.pv}，上线 ${r.days} 天，广告 ${r.adDays ?? '—'} 天，环比 ${fmtChg(r.change)}，累计营收 ${r.cumRevenue == null ? '—' : `$${r.cumRevenue.toFixed(2)}`} ${cond}`,
    );
  }
}
md.push('');

// 条件 B 要到「广告挂了 60 天」才有站触发，中间这一段得看得见，否则规则像不存在。
const nearing = rows.filter(
  (r) => r.grade !== '不再维护' && r.pv < 50 && r.adDays != null && r.adDays >= 45 && r.cumRevenue === 0,
);
md.push('## 条件 B 预警（广告已挂 45–59 天且零营收）');
md.push('');
if (nearing.length === 0) {
  md.push('本轮没有站进入条件 B 的 15 天预警窗口。');
} else {
  md.push('这些站再撑不到营收就会在广告满 60 天那轮转 `不再维护`。**先查广告链路，别急着止损**：');
  md.push('`node scripts/check-ad-slots.mjs --live`、Adsterra 后台该域名是否已激活。');
  md.push('');
  for (const r of nearing) md.push(`- **${r.dir}** — 广告 ${r.adDays} 天，PV ${r.pv}，累计营收 $0`);
}
md.push('');

const a = rows.filter((r) => r.grade === '加码');
md.push('## 加码名单');
md.push('');
if (a.length === 0) {
  md.push('本轮没有站点达到加码线（PV ≥ 300，或 PV ≥ 100 且环比 ≥ +50%）。');
} else {
  for (const r of a) md.push(`- **${r.dir}** — PV ${r.pv}，环比 ${fmtChg(r.change)}`);
}
md.push('');

if (unledgered.length > 0) {
  md.push('## 台账缺行');
  md.push('');
  md.push(`这些目录有流量数据但台账里没有对应记录：${unledgered.join('、')}`);
  md.push('');
}

if (APPLY) {
  const patch = rows
    .filter((r) => r.recordId && r.grade !== UNDECIDABLE && r.prevGrade !== r.grade)
    .map((r) => [r.recordId, { 生命周期状态: r.grade }]);
  if (patch.length > 0) {
    lark([
      'base',
      '+record-batch-update',
      '--base-token',
      BASE_TOKEN,
      '--table-id',
      TABLE_ID,
      '--json',
      JSON.stringify({ update_records: Object.fromEntries(patch) }),
    ]);
    md.push(`## 回写`);
    md.push('');
    md.push(`已回写台账 \`生命周期状态\`：${patch.length} 条。`);
    md.push('');
    console.log(`回写台账：${patch.length} 条`);
  } else {
    console.log('台账分级无变化，未回写。');
  }
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, md.join('\n'));

console.log(
  `报告：${path.relative(REPO, OUT)} — ` +
    [...GRADES, UNDECIDABLE].map((g) => `${g} ${counts[g]}`).join(' / '),
);
