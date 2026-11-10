#!/usr/bin/env node
/** @deprecated 2026-11-11 退役（只读保留一周，确认新流程稳定后删除）
 *
 * 退役原因：复采机制 2026-11-11 废除。选词已改为「滑动窗口 + 三道闸」，唯一入口是
 * `node scripts/daily-scan.mjs --harvest --probe --write`（见 docs/STRATEGY-选词与评分.md）。
 * 本脚本仍可运行，但结果不再纳入每日验收；定时轮 MUST NOT 再调用它。
 * 删除日期：2026-11-18（若届时新流程连续一周无异常）。
 */
console.error('[deprecated] 本脚本 2026-11-11 起退役，请改用 node scripts/daily-scan.mjs');
/**
 * check-stale-actions.mjs — 候选池「到期该动但没人动」的行动项检查
 *
 * 事故来源（2026-11-06，RULE-003）：`需采集` / `观察` 两类的**复采日期只活在散文里**。
 * selection-2026-11-06.md 写「复采 2026-11-12」、池内 #309/#311 写「D+7 2026-11-13 复采再判」，
 * 但没有任何脚本读得到这个日期 —— 于是每晚的采集轮只能按「所有 需采集 行」全量重采。
 * 2026-11-06 07:37 轮就是这样花了约 23 分钟，去重采 22 个 6 天前就已采过、
 * 结论写着「Suggest 收录滞后、7 天后再采」的候选，全部假阴性。
 * 与 #169 Queen's Domain 同一失效类：结论写了，但没人回来执行，也没有脚本能发现。
 *
 * 谁修：主 Agent 每天第一件事的第三查（见 docs/agents/08）；
 *       采集轮以本脚本 `--due` 输出的名单为唯一入口（见 docs/agents/14）。
 *
 * ── 判定依据（可复核，不靠感觉）────────────────────────────────────────────
 * 1. 候选行：CANDIDATE-POOL.md 里以 `|` 开头、第一格（# 列）是纯数字的行。
 *    列定义见池头：`# | 游戏 | 类型 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 上线日 |
 *    Wiki | 发现日 | 结论 | 证据` —— 结论 = 倒数第二格，证据 = 最后一格。
 *    本脚本只处理状态为 `需采集` 或 `观察` 的行；其余（待分析/可建/放弃/已建站/已预留/低优先）
 *    一律不碰 —— 它们各有自己的闸（候选分析员 / check-unbuilt-candidates.mjs）。
 * 2. 状态识别 MUST 看**结论格开头的第一个词**，不是看格子里有没有出现某词。
 *    反例：#309 结论是 `⏳ 观察（…需求 2 硬否决…宽松读法 14 分可建）`，格内同时出现
 *    「观察」和「可建」，用 includes 判断会错判成可建行。
 * 3. 复采到期日按优先级取：
 *    a) 结论格里的机器可读标签 `复采 YYYY-MM-DD` 或 `YYYY-MM-DD 复采`
 *       （#309/#311 写的是「D+7 2026-11-13 复采再判」，命中第二种写法）；
 *    b) 取不到标签 → **上次实际采词日 + --days（默认 7）**。上次采词日从
 *       `keyword-results/.data/*.json` 的 `runs[].at` 取最大值，按**本机时区**换算成日期
 *       （`.data` 里是 UTC；北京时间 08:00 的采集在 UTC 还是前一天，用 UTC 日期会整体差一天）；
 *    c) 从没采过词的 `需采集` 行 → 到期日 = 池内「发现日」，即**立刻到期**
 *       （`需采集` 的字面意思就是「该采了」，没有冷却期）。
 * 4. 分级（--days 默认 7，--grace 默认 7）：
 *    - 到期日 ≤ 今天，且**明确写了日期**（a）→ 过期即 ERROR（分析员写了具体哪天，错过就是错过）
 *    - 到期日 ≤ 今天，派生日期（b/c）→ `DUE`（需采集）/ `REVIEW`（观察）；过期 ≥ --grace 天才升 ERROR
 *      （派生日期是估算不是承诺，留 7 天宽限 = 整整一个额外周期不动作才算事故；
 *       写死 3 天会把 2026-10-26 那批「差 1 分、等 Trends」的观察行立刻刷成红，
 *       而它们该做的是复评不是恐慌）
 *    - 到期日 > 今天 → `PENDING`，本轮跳过，写明「还剩 N 天」
 *    - `观察` 行既无显式日期、也从未采过词 → `NO-DUE`（INFO）。这类是条件式观察
 *      （「等口碑回升」「定档当天升级为需采集」），没有固定复采日，**不报错**；
 *      新写的 `观察` 行 MUST 带 `复采 YYYY-MM-DD`（见 docs/agents/23）。
 *    动作按岗位分：`需采集` 到期 = 采集轮去采（`--due` 名单，**含 ERROR 行** ——
 *    ERROR 的意思是「早该采却没采」，不放进名单会出现「报红但永远不采」的死角）；
 *    `观察` 到期 = 分析员复评要不要再采，不进采集名单。
 * 5. slug：优先抓行内 `keyword-results/<slug>.md`；抓不到再拿游戏名去 `.data/*.json` 的
 *    `game` 字段做规范化匹配（小写、去标点），支持前缀互含（`.data/game` 常是简称：
 *    Runika / Ski-E-O / TANUKI: Pon's Summer 都不是全名）；再抓不到 → 游戏名规范化。
 *    slug 的权威来源是 `.data` 文件名（= 采词脚本写入时用的 slug），所以匹配成功时用文件名。
 *
 * 用法：
 *   node scripts/check-stale-actions.mjs              # 人读报告
 *   node scripts/check-stale-actions.mjs --due        # 只打印本轮该采的 slug（一行一个）
 *   node scripts/check-stale-actions.mjs --json       # 供定时任务消费
 *   node scripts/check-stale-actions.mjs --write      # 另写 .agent/stale-actions.md
 *   node scripts/check-stale-actions.mjs --date 2026-11-13   # 试算（不改系统时间）
 *   node scripts/check-stale-actions.mjs --days 5     # 改默认复采周期
 *
 * 退出码：有 ERROR → 1；只有 DUE / PENDING / NO-DUE → 0（与 check-new-sites / seo-check 一致）。
 *         `--due` 模式下即使有 ERROR 也 exit 0 —— 它只负责给名单，报红由默认模式负责。
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const val = (f, d) => {
  const i = argv.indexOf(f);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d;
};

const POOL = path.join(ROOT, 'keyword-results/CANDIDATE-POOL.md');
const DATA_DIR = path.join(ROOT, 'keyword-results/.data');
const REPORT_OUT = path.join(ROOT, '.agent/stale-actions.md');
const JSON_OUT = has('--json');
const DUE_ONLY = has('--due');
const WRITE = has('--write');
const DAYS = Math.max(1, Number(val('--days', '7')) || 7);
const GRACE = Math.max(1, Number(val('--grace', '7')) || 7);

const pad = (n) => String(n).padStart(2, '0');
const localISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const TODAY = val('--date', null) || localISO(new Date());
const dayMs = 86400000;
const addDays = (iso, n) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  return localISO(d);
};
const diffDays = (a, b) =>
  Math.round((new Date(`${a}T00:00:00`) - new Date(`${b}T00:00:00`)) / dayMs);

if (!fs.existsSync(POOL)) {
  console.error(`✗ 找不到候选池：${POOL}`);
  process.exit(2);
}

/* ───────────── .data 索引：slug / game → 最近采词日 ───────────── */
/** 归一化游戏名：去连字符/标点，并丢掉 and / the / of 这类不改变指称的词。
 *  为什么必须丢：`.data` 的 `game` 是采词时写的，与池内写法常差一个虚词 ——
 *  #289 池内 `Duat: Beyond Light & Shadow` vs `.data` `Duat: Beyond Light and Shadow`，
 *  只去标点会得到 duatbeyondlightshadow / duatbeyondlightandshadow，前缀互含判不出，
 *  于是把「今天刚采过」误报成「从未采词」。#293 `Dust & Diamonds` vs `Dust and Diamonds` 同理。 */
const STOP = new Set(['and', 'the', 'of', 'a', 'an', 'in', 'to', 'us']);
const wordsOf = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w));
const norm = (s) => wordsOf(s).join('');
/** 词序列前缀判定：用来承接 `.data` 里的简称（`Runika` / `Ski-E-O`）。
 *  为什么不用字符串前缀：`dune` 是 `dunewalker` 的字符串前缀，却是两款不同的游戏；
 *  按整词比较就不会串。 */
const isWordPrefix = (a, b) => {
  const [s, l] = a.length <= b.length ? [a, b] : [b, a];
  return s.every((w, i) => w === l[i]);
};

/** @type {{slug:string, game:string, words:string[], normGame:string, lastHarvest:string|null}[]} */
const dataIndex = [];
if (fs.existsSync(DATA_DIR)) {
  for (const f of fs.readdirSync(DATA_DIR)) {
    if (!f.endsWith('.json')) continue;
    let j;
    try {
      j = JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), 'utf8'));
    } catch {
      continue;
    }
    const runs = Array.isArray(j.runs) ? j.runs : [];
    let last = null;
    for (const r of runs) {
      const at = r && r.at ? new Date(r.at) : null;
      if (at && !Number.isNaN(at.getTime())) {
        const d = localISO(at);
        if (!last || d > last) last = d;
      }
    }
    dataIndex.push({
      slug: j.slug || f.replace(/\.json$/, ''),
      game: j.game || '',
      words: wordsOf(j.game || ''),
      normGame: norm(j.game || ''),
      lastHarvest: last,
    });
  }
}

function findData(gameName) {
  const words = wordsOf(gameName);
  const n = words.join('');
  if (!n) return null;
  const exact = dataIndex.find((d) => d.normGame && d.normGame === n);
  if (exact) return exact;
  return (
    dataIndex.find(
      (d) => d.words.length > 0 && d.normGame.length >= 4 && isWordPrefix(words, d.words),
    ) || null
  );
}

/* ───────────── 解析候选池 ───────────── */
const STATUS_WORDS = ['需采集', '观察', '可建', '低优先', '放弃', '已建站', '已预留', '待分析'];

function leadingStatus(concl) {
  const s = String(concl || '')
    .replace(/^[\s>*_~✅❌⏳⚠️🔴🟡⏸️👍-]+/u, '')
    .trim();
  for (const w of STATUS_WORDS) if (s.startsWith(w)) return w;
  return null;
}

function cleanGame(cell) {
  return String(cell || '')
    .replace(/\*\*/g, '')
    .replace(/[（(][^）)]*[）)]\s*$/u, '')
    .trim();
}

function slugFromRow(text) {
  const re = /keyword-results\/([a-z0-9][a-z0-9-]*)\.md/gi;
  let m;
  const skip = /^(index|selection-|discovery-|命中率分析)/i;
  const badTail = /-(matrix|sources|feedback|expand-\d{4}-\d{2}-\d{2})$/;
  while ((m = re.exec(text))) {
    const s = m[1];
    if (skip.test(s) || badTail.test(s)) continue;
    return s;
  }
  return null;
}

const rows = [];
const lines = fs.readFileSync(POOL, 'utf8').split('\n');
lines.forEach((line, i) => {
  if (!line.trim().startsWith('|')) return;
  const cells = line.split('|').slice(1, -1).map((s) => s.trim());
  if (cells.length < 6) return;
  if (!/^\d+$/.test(cells[0])) return;

  const concl = cells[cells.length - 2] || '';
  const evidence = cells[cells.length - 1] || '';
  const status = leadingStatus(concl);
  if (status !== '需采集' && status !== '观察') return;

  const num = Number(cells[0]);
  const game = cleanGame(cells[1]);
  const discovered = /^\d{4}-\d{2}-\d{2}$/.test(cells[10] || '') ? cells[10] : null;

  /* 显式复采日 */
  let explicitDue = null;
  const m1 = concl.match(/(\d{4}-\d{2}-\d{2})\s*复采/);
  const m2 = concl.match(/复采[^0-9]{0,8}(\d{4}-\d{2}-\d{2})/);
  if (m1) explicitDue = m1[1];
  else if (m2) explicitDue = m2[1];

  /* slug + 上次采词日 */
  const data = findData(game);
  const slug = slugFromRow(`${concl} ${evidence}`) || (data && data.slug) || norm(game);
  const lastHarvest = data ? data.lastHarvest : null;

  /* 到期日 */
  let nextDue = null;
  let basis = null;
  if (explicitDue) {
    nextDue = explicitDue;
    basis = 'pool';
  } else if (lastHarvest) {
    nextDue = addDays(lastHarvest, DAYS);
    basis = 'harvest';
  } else if (status === '需采集') {
    nextDue = discovered || TODAY;
    basis = 'never';
  }

  let level;
  let note;
  if (!nextDue) {
    level = 'NO-DUE';
    note = '观察行无复采日期，按条件式观察处理（新写的观察行 MUST 带「复采 YYYY-MM-DD」）';
  } else {
    const overdue = diffDays(TODAY, nextDue);
    // 到期的动作按岗位分：需采集 → 采集轮去采；观察 → 分析员复评（要不要再采由他判）
    const action = status === '需采集' ? 'DUE' : 'REVIEW';
    const basisText =
      basis === 'harvest'
        ? `上次采词 ${lastHarvest} + ${DAYS} 天`
        : basis === 'never'
          ? `发现日 ${discovered || TODAY}，从未采词`
          : '池内日期';
    if (overdue < 0) {
      level = 'PENDING';
      note = `未到期，还剩 ${-overdue} 天（${basisText}）`;
    } else if (basis === 'pool' && overdue >= 1) {
      // 池内日期当天是「该动手」，不是「已漏」；过期一天才算漏
      level = 'ERROR';
      note = `池内约定 ${nextDue} 复采，已过期 ${overdue} 天 —— 到期未采`;
    } else if (basis === 'pool') {
      level = action;
      note = `池内约定 ${nextDue} 复采，今天到期 —— ${status === '需采集' ? '本轮应采' : '分析员复评'}`;
    } else if (overdue >= GRACE) {
      level = 'ERROR';
      note = `应于 ${nextDue} 动手（${basisText}），已过期 ${overdue} 天 —— 漏了整个周期`;
    } else {
      level = action;
      note =
        status === '需采集'
          ? `到期（${basisText}），本轮应采`
          : `复评到期（${basisText}）：分析员重看要不要再采，不一定要采`;
    }
  }

  rows.push({
    num,
    game,
    status,
    slug,
    discovered,
    explicitDue,
    lastHarvest,
    nextDue,
    basis,
    level,
    note,
    line: i + 1,
  });
});

rows.sort((a, b) => (a.nextDue || '9999').localeCompare(b.nextDue || '9999') || a.num - b.num);

/* ───────────── 输出 ───────────── */
// 采集名单 MUST 含 ERROR：ERROR 的意思是「早该采、到现在还没采」，
// 不放进名单就会出现「报红但永远不采」的死角。
const harvest = rows.filter((r) => r.status === '需采集' && (r.level === 'DUE' || r.level === 'ERROR'));
const review = rows.filter((r) => r.status === '观察' && (r.level === 'REVIEW' || r.level === 'ERROR'));
const errors = rows.filter((r) => r.level === 'ERROR');
const pending = rows.filter((r) => r.level === 'PENDING');
const noDue = rows.filter((r) => r.level === 'NO-DUE');

if (DUE_ONLY) {
  // 只给采集轮需要的 slug。观察行的复评不是采集活，不混进这个名单。
  for (const r of harvest) console.log(r.slug);
  process.exit(0);
}

if (JSON_OUT) {
  console.log(
    JSON.stringify(
      {
        date: TODAY,
        days: DAYS,
        grace: GRACE,
        summary: {
          rows: rows.length,
          harvest: harvest.length,
          review: review.length,
          error: errors.length,
          pending: pending.length,
          noDue: noDue.length,
        },
        harvestSlugs: harvest.map((r) => r.slug),
        reviewRows: review.map((r) => ({ num: r.num, game: r.game })),
        rows,
      },
      null,
      2,
    ),
  );
  process.exit(errors.length ? 1 : 0);
}

const icon = { ERROR: '🔴', DUE: '🟡', REVIEW: '🔵', PENDING: '· ', 'NO-DUE': '· ' };
console.log(`候选池行动项检查 — ${TODAY}（复采周期 ${DAYS} 天）\n`);
for (const r of rows) {
  const d = r.nextDue ? `${r.nextDue}` : '无日期';
  console.log(
    `${icon[r.level] || '  '} ${String(r.level).padEnd(8)} #${String(r.num).padEnd(3)} ${d}  ${r.status === '需采集' ? '需采集' : '观察  '}  ${r.game}`,
  );
  console.log(`              ${r.note}`);
}
console.log(
  `\n汇总：${rows.length} 行（需采集 ${rows.filter((r) => r.status === '需采集').length} / 观察 ${rows.filter((r) => r.status === '观察').length}）` +
    ` — ERROR ${errors.length} / 该采 ${harvest.length} / 待复评 ${review.length} / 未到期 ${pending.length} / 无复采日 ${noDue.length}`,
);
if (harvest.length) {
  console.log(`\n本轮该采（--due 输出）：${harvest.map((r) => r.slug).join(' ')}`);
} else {
  console.log(`\n本轮无到期需采集 —— 采集轮可整段跳过，MUST NOT 全量重采。`);
}
if (review.length) {
  console.log(`待复评（分析员，非采集）：${review.map((r) => `#${r.num} ${r.game}`).join('；')}`);
}

if (WRITE) {
  const md = [
    `# 候选池行动项 — ${TODAY}`,
    '',
    `> 由 \`node scripts/check-stale-actions.mjs --write\` 生成，MUST NOT 手改。`,
    `> 复采周期 ${DAYS} 天、宽限 ${GRACE} 天；ERROR ${errors.length} / 该采 ${harvest.length} / 待复评 ${review.length} / 未到期 ${pending.length} / 无复采日 ${noDue.length}。`,
    '',
    '| 级别 | # | 游戏 | 状态 | 上次采词 | 到期日 | 说明 |',
    '|---|---|---|---|---|---|---|',
    ...rows.map(
      (r) =>
        `| ${r.level} | ${r.num} | ${r.game} | ${r.status} | ${r.lastHarvest || '—'} | ${r.nextDue || '—'} | ${r.note.replace(/\|/g, '/')} |`,
    ),
    '',
    `本轮该采：${harvest.length ? harvest.map((r) => `\`${r.slug}\``).join(' ') : '（无）'}`,
    '',
    `待复评：${review.length ? review.map((r) => `#${r.num} ${r.game}`).join('；') : '（无）'}`,
    '',
  ].join('\n');
  fs.writeFileSync(REPORT_OUT, md);
  console.log(`\n报告已写入 ${path.relative(ROOT, REPORT_OUT)}`);
}

process.exit(errors.length ? 1 : 0);
