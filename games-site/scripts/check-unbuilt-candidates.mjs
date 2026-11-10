#!/usr/bin/env node
/** @deprecated 2026-11-11 退役（只读保留一周，确认新流程稳定后删除）
 *
 * 退役原因：候选池 2026-11-10 起冷冻。选词已改为「滑动窗口 + 三道闸」，唯一入口是
 * `node scripts/daily-scan.mjs --harvest --probe --write`（见 docs/STRATEGY-选词与评分.md）。
 * 本脚本仍可运行，但结果不再纳入每日验收；定时轮 MUST NOT 再调用它。
 * 删除日期：2026-11-18（若届时新流程连续一周无异常）。
 */
console.error('[deprecated] 本脚本 2026-11-11 起退役，请改用 node scripts/daily-scan.mjs');
/**
 * check-unbuilt-candidates.mjs — 找出「候选池里标了可建、但没有站点目录」的漏建候选
 *
 * 事故来源（2026-11-06，RULE-002）：候选 #169 Queen's Domain 在 CANDIDATE-POOL.md
 * 2026-11-01 已判「✅ 可建（14 分）」，结论写着「建站排队在 #164 SULFUR 之后」。
 * SULFUR 建完后 Queen's Domain 一直没建：没有站点目录、deploy-log 0 条、STATS 无记录。
 * 排队信息只活在散文里，没有任何脚本能发现它漏了 —— 靠临时脚本才翻出来。
 * MEMORY 教训：「规则要配脚本和责任人」。这个脚本就是那条规则的执行体。
 *
 * 谁修：主 Agent。每天第一件事的验收 MUST 包含本脚本 exit 0（见 docs/agents/08）。
 *
 * ── 判定依据（可复核，不靠感觉）────────────────────────────────────────────
 * 1. 候选行：CANDIDATE-POOL.md 里以 `|` 开头、第二格（# 列）是纯数字的行。
 *    列定义见池头：`# | 游戏 | 类型 | 需求 | 竞争 | 内容 | 生命周期 | 总分 | 上线日 |
 *    Wiki | 发现日 | 结论 | 证据` —— 结论取倒数第二格，证据取最后一格。
 * 2. 「标了可建」：结论格出现 `可建`，且不出现 `放弃`（但若结论含主 Agent/主管裁决痕迹，
 *    正文里的条件式「则放弃」不算最终放弃 —— 2026-11-06 补，防止刚裁决进队列的行被误跳过）。
 *    为什么要排除 `放弃`：部分放弃行会写「14 分可建，需主管决策」这类边界分析
 *    （#144 / #146 / #159），那不是最终结论，不能算漏建。
 * 3. 排除（不算漏建）：
 *    - 结论含 `已建站`（已经建了，哪怕正文里写了「原评：可建」）
 *    - 结论含 `已预留`（用户手工建站，Agent MUST NOT 自动建；#231/#232）
 *    - 结论含 `不再维护`（止损站，MUST NOT 再投入）
 *    - 结论同时含 `P 敏感` 与 `待复核/待定/未定/需主管决策`，且 **没有** 主管拍板痕迹
 *      （`主管复核/主管裁定/不淘汰`）—— 这是「未定论」，不是「已批准」。
 *      #169 的结论同时有「P 敏感提示」和「可建（待复核）」，但开头已写
 *      「主管复核：P 按 #141 先例取 2.0 → 不淘汰」，属于已拍板，因此 **不排除**，
 *      正是本脚本要抓的那一条。
 * 4. slug：优先从行内抓 `keyword-results/<slug>.md`（排除 selection-/discovery-/INDEX/
 *    命中率分析，以及 -matrix/-sources/-feedback/-expand-日期 后缀），抓不到再用游戏名
 *    规范化（小写、去标点）。抓不到 slug 记 WARN。
 * 5. 「有站」：存在 `<repo>/<slug>wiki/` 或 `<repo>/<slug>/`，或存在以 slug 开头的
 *    `*wiki` 目录，或 `.agent/deploy-log.jsonl` 的 site 字段等于/以 slug 开头
 *    （例：silica → silicagamewiki 也算有站）。
 * 6. 批准日期：取「发现日」格 + 结论格里的 YYYY-MM-DD，取最早一个；
 *    **不含「上线日」格** —— 上线日是发售日，不是批准日（#169 若取上线日 2026-10-30
 *    会把已过天数算成 7 天，而批准日是 2026-11-01）。取不到日期 → WARN「无批准日期」。
 *    2026-11-06 补：「主 Agent 裁决（YYYY-MM-DD）」/「主管裁定（YYYY-MM-DD）」优先作为批准日 ——
 *    重新分级（观察 → 可建）的行不能用「发现日」当批准日，否则刚裁决即报 ERROR。
 * 7. 分级：已过天数 ≥ --max-days（默认 3）→ ERROR；< 阈值 → WARN（还在排队）。
 *    退出码：有 ERROR → 1；只有 WARN 或全清 → 0（与 check-new-sites / seo-check 一致）。
 * 8. **未发售的游戏不算漏建（2026-11-06 加）**：池内「上线日」列填的是游戏发售日。
 *    发售日 > 今天 → 一律 WARN，note 写「未发售，发售日 YYYY-MM-DD（距今 N 天）」。
 *    理由：首版只看批准日，把 #199 Spirit Crossing（发售 2026-11-16）、
 *    #201 Main Sequence（发售 2026-11-12）也报成 ERROR —— 它们 11-03 判可建，
 *    但游戏还没出，这时没建站是排期不是漏建。每天两条假警报会把真漏建
 *    （#169 Queen's Domain，发售 2026-10-30 已发售）淹掉。
 *    发售日一过，同一条自动翻成 ERROR，不需要人工改池。
 *    发售日缺失/解析不出 → 按已发售处理（宁可多报，不漏报）。
 *
 * 用法：
 *   node scripts/check-unbuilt-candidates.mjs
 *   node scripts/check-unbuilt-candidates.mjs --max-days 5
 *   node scripts/check-unbuilt-candidates.mjs --json     # 供定时任务/看板消费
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
const DEPLOY_LOG = path.join(ROOT, '.agent/deploy-log.jsonl');
const JSON_OUT = has('--json');
const MAX_DAYS = Math.max(0, Number(val('--max-days', '3')) || 0);

const _now = new Date();
const TODAY_ISO = `${_now.getFullYear()}-${String(_now.getMonth() + 1).padStart(2, '0')}-${String(_now.getDate()).padStart(2, '0')}`;

if (!fs.existsSync(POOL)) {
  console.error(`✗ 找不到候选池：${POOL}`);
  process.exit(2);
}

/* ───────────── 解析候选池 ───────────── */

const DATE_RE = /\b(20\d{2})-(\d{2})-(\d{2})\b/g;

const normalizeSlug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '');

const cleanGameName = (s) =>
  String(s)
    .replace(/\*\*/g, '')
    .replace(/~~/g, '')
    .trim();

function datesIn(text) {
  const out = [];
  for (const m of String(text).matchAll(DATE_RE)) {
    const iso = `${m[1]}-${m[2]}-${m[3]}`;
    const d = new Date(`${iso}T00:00:00`);
    if (!Number.isNaN(d.getTime())) out.push(iso);
  }
  return out;
}

function slugFromRow(line, game) {
  const raw = [...line.matchAll(/keyword-results\/([A-Za-z0-9][A-Za-z0-9._-]*)\.md/g)]
    .map((m) => m[1])
    .filter((n) => !/^(selection|discovery|INDEX|命中率分析)/i.test(n))
    .map((n) =>
      n
        .replace(/-serp-urls$/i, '')
        .replace(/-matrix$/i, '')
        .replace(/-sources$/i, '')
        .replace(/-feedback$/i, '')
        .replace(/-expand-\d{4}-\d{2}-\d{2}$/i, ''),
    )
    .filter((n) => n && !/^\d{4}-\d{2}-\d{2}$/.test(n));
  return normalizeSlug(raw[0] || game);
}

const lines = fs.readFileSync(POOL, 'utf8').split('\n');
const rows = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (!line.trimStart().startsWith('|')) continue;

  const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((s) => s.trim());
  if (cells.length < 3 || !/^\d+$/.test(cells[0])) continue;

  const num = Number(cells[0]);
  const game = cleanGameName(cells[1] || '');
  const conclusion = cells[cells.length - 2] || '';
  const total = (cells[7] || '—').replace(/\*\*|~~/g, '').trim() || '—';
  // 「上线日」列（index 8）填的是游戏发售日，不是我们建站的日子（见文件头判定依据 8）
  const releaseCell = cells.length >= 9 ? cells[8] : '';

  if (!/可建/.test(conclusion)) continue;
  // 最终结论以「观察 / 需采集 / 待分析」开头的行不是已批准建站 —— 它们要等复采/复评
  // 转成 ✅ 可建 才进队列。正文里出现「宽松读法 X 分可建」只是边界分析，不是批准。
  // 2026-11-08 补：#309 Funnel Runners / #311 I Know a Guy 的结论以「⏳ 观察」开头，
  // 括号里写了「宽松读法 14 分可建」，首版只看整格是否含「可建」+ 有无主管裁决痕迹，
  // 于是每天两条假 ERROR，会淹掉真漏建（与 #199/#201 假警报同属一个失效类）。
  const leadingText = conclusion.replace(/^[^\p{L}\p{N}]+/u, '');
  if (/^(?:观察|需采集|待分析|待评|待复采)/.test(leadingText)) continue;
  // 最终结论是「放弃」的行跳过。① 结论以「放弃 / ❌ 放弃 / ❌ **放弃」开头 → 最终判定是放弃
  // （#79 的「主管裁定：维持放弃」由此兜住）；② 正文含「放弃」且无主 Agent/主管拍板痕迹 → 排除。
  // 主 Agent 裁决进建站队列的行（✅ 可建…，正文里可能写「P≥3 则放弃」）不算放弃，
  // 否则刚裁决的行会被误跳过，重演 RULE-002 漏建。
  const leadingGiveUp = /^\s*(?:[^\w\s]{1,4}\s*)?\**\s*放弃/.test(conclusion);
  if (leadingGiveUp) continue;
  const ruledByMain = /主\s*Agent\s*裁决|主管裁定|主管复核/.test(conclusion);
  if (/放弃/.test(conclusion) && !ruledByMain) continue;
  if (/已建站/.test(conclusion)) continue; // 已建站，正文可能写「原评：可建」
  if (/已预留/.test(conclusion)) continue; // 用户手工建站
  if (/不再维护/.test(conclusion)) continue; // 止损站

  const undecided =
    /P\s*敏感/.test(conclusion) &&
    /待复核|待定|未定|需主管决策/.test(conclusion) &&
    !/主管复核|主管裁定|不淘汰/.test(conclusion);
  if (undecided) continue;

  const slug = slugFromRow(line, game);

  // 批准日期：若结论里有「主 Agent 裁决（YYYY-MM-DD）」/「主管裁定（YYYY-MM-DD）」，
  // 以该裁决日为准（重新分级的行不能拿「发现日」当批准日，否则刚裁决就报 ERROR）；
  // 否则取发现日格 + 结论格；不含上线日格（见文件头判定依据 6）。
  const discoveryCell = cells.length >= 3 ? cells[cells.length - 3] : '';
  const rulingDates = [...conclusion.matchAll(/(?:主\s*Agent\s*裁决|主管裁定|主管复核)[（(]\s*(20\d{2}-\d{2}-\d{2})/g)].map((m) => m[1]);
  let candidates = rulingDates.length
    ? rulingDates
    : [...datesIn(discoveryCell), ...datesIn(conclusion)];
  if (!candidates.length) {
    const releaseCellIdx = cells.length - 5; // 13 列时 = 上线日（index 8）
    candidates = datesIn(cells.filter((_, idx) => idx !== releaseCellIdx).join(' '));
  }
  const approvedAt = candidates.sort()[0] || null;
  const releaseAt = datesIn(releaseCell).sort()[0] || null;

  let age = null;
  if (approvedAt) {
    const d0 = new Date(`${approvedAt}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    age = Math.round((today - d0) / 86400000);
  }

  // 未发售（发售日 > 今天）→ 排期不是漏建，降 WARN；发售日一过自动升 ERROR
  const pending = releaseAt ? releaseAt > TODAY_ISO : false;
  const daysToRelease = pending
    ? Math.round(
        (new Date(`${releaseAt}T00:00:00`) - new Date(`${TODAY_ISO}T00:00:00`)) / 86400000,
      )
    : null;

  const level = pending || !approvedAt ? 'WARN' : age >= MAX_DAYS ? 'ERROR' : 'WARN';
  const note = pending
    ? `未发售，发售日 ${releaseAt}（距今 ${daysToRelease} 天）— 排期不是漏建`
    : !approvedAt
      ? '无批准日期'
      : age >= MAX_DAYS
        ? `批准 ${age} 天，超过阈值 ${MAX_DAYS} 天，疑似漏建`
        : `批准 ${age} 天，仍在排队窗口（阈值 ${MAX_DAYS} 天）`;

  rows.push({ num, game, total, approvedAt, releaseAt, age, level, slug, note, line: i + 1 });
}

/* ───────────── 有站判定 ───────────── */

const siteDirs = new Set(
  fs.readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name),
);
const deployedSites = new Set();
if (fs.existsSync(DEPLOY_LOG)) {
  for (const line of fs.readFileSync(DEPLOY_LOG, 'utf8').split('\n')) {
    if (!line) continue;
    try {
      const l = JSON.parse(line);
      if (l.site) deployedSites.add(String(l.site));
    } catch { /* 坏行跳过 */ }
  }
}

function hasSite(slug) {
  if (!slug) return false;
  if (siteDirs.has(slug) || siteDirs.has(`${slug}wiki`)) return true;
  for (const d of siteDirs) if (d.endsWith('wiki') && d.startsWith(slug)) return true;
  for (const s of deployedSites) if (s === slug || s === `${slug}wiki` || s.startsWith(slug)) return true;
  return false;
}

const unbuilt = rows
  .filter((r) => !hasSite(r.slug))
  .sort((a, b) => (a.level === b.level ? a.num - b.num : a.level === 'ERROR' ? -1 : 1));

const errors = unbuilt.filter((r) => r.level === 'ERROR');
const warns = unbuilt.filter((r) => r.level === 'WARN');

/* ───────────── 输出 ───────────── */

if (JSON_OUT) {
  console.log(JSON.stringify({
    maxDays: MAX_DAYS,
    scanned: rows.length,
    error: errors.length,
    warn: warns.length,
    rows: unbuilt,
  }, null, 2));
} else {
  console.log(`候选池漏建检查 — 标「可建」但无站点目录的候选（阈值 ${MAX_DAYS} 天）\n`);
  if (!unbuilt.length) {
    console.log('✅ 没有漏建候选。');
  } else {
    const head = ['#', '游戏', '总分', '批准日期', '已过天数', '级别', '说明'];
    const cell = (r) => [
      r.num,
      r.game,
      r.total,
      r.approvedAt || '—',
      r.age ?? '—',
      r.level,
      r.slug ? `${r.note}（slug: ${r.slug}）` : r.note,
    ];
    const wid = (s) => [...String(s)].reduce((n, ch) => n + (ch.charCodeAt(0) > 0x2e80 ? 2 : 1), 0);
    const pad = (s, w) => String(s) + ' '.repeat(Math.max(0, w - wid(s)));
    const widths = head.map((h, i) => Math.max(wid(h), ...unbuilt.map((r) => wid(cell(r)[i]))));
    const line = (arr) => arr.map((c, i) => pad(c, widths[i])).join('  ');
    console.log(line(head));
    console.log(widths.map((w) => '─'.repeat(w)).join('  '));
    for (const r of unbuilt) console.log(line(cell(r)));
    console.log(`\n汇总：ERROR ${errors.length} / WARN ${warns.length}`);
    if (errors.length) {
      console.log(
        '\nERROR 项 MUST 当天给结论（建站，或把池内结论改为「放弃」并写明原因）。\n' +
        'MUST NOT 只留 WARN 不管 —— 排队信息只写在结论散文里，脚本只能提醒，闭环靠人。',
      );
    }
  }
}

process.exit(errors.length ? 1 : 0);
