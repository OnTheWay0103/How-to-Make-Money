#!/usr/bin/env node
/**
 * maintenance-queue.mjs — 旧站每日维护队列。
 *
 * 做什么：
 *   1. 按「最久没处理」轮转一批站点（默认 12 个/天，约 7 天覆盖全部）。
 *   2. 读 logs/gsc-raw.json：曝光够、排名 4–30、站内没覆盖的词 → 补页/补节。
 *   3. 对每个站跑谷歌下拉（游戏名 + 站内高曝光 query），找下拉里出现、站内没覆盖的词。
 *   4. 合并、打分、输出 logs/maintenance/{date}/queue.json + report.md。
 *
 * 用法：
 *   node scripts/maintenance-queue.mjs                     # 默认 batch 12
 *   node scripts/maintenance-queue.mjs --batch 20
 *   node scripts/maintenance-queue.mjs --site witchspirewiki
 *   node scripts/maintenance-queue.mjs --no-autocomplete   # 只跑 GSC
 *   node scripts/maintenance-queue.mjs --dry-run           # 不写 state
 *
 * 前置：先跑 node scripts/gsc-pull.mjs（默认全部站）刷新 logs/gsc-raw.json。
 *
 * 口径：
 *   - 只处理内容缺口，不改代码、不部署；写入/部署由后续 Agent 或人工执行。
 *   - coverageLevel 与 keyword-coverage / gsc-gaps 同源（lib/site-pages.mjs），
 *     meta = 已有独立页；heading/body = 有页但缺这一节；null = 真缺口。
 *   - 谷歌下拉只证明「有人这么搜」，不证明游戏里有这个东西；写页前仍要双源核实。
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { coversTokens, gameNameOf, indexSitePages, siteNameOf, tokensOf } from './lib/site-pages.mjs';
import { ledgerHostOfDir, resolveLedgerTable, lark, cellScalar } from './lib/month-ledger.mjs';
import { weakPageTasks, deviceGapTasks, DEVICE_GAP_ACTION } from './lib/weak-pages.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const RAW_FILE = path.join(REPO, 'logs', 'gsc-raw.json');
const STATE_FILE = path.join(REPO, 'logs', 'maintenance-state.json');
const OUT_ROOT = path.join(REPO, 'logs', 'maintenance');
const SUGGEST_PY =
  process.env.MONEY_KEYWORDS_SUGGEST ||
  '/Users/zhaoq0103/.claude/skills/money-keywords/scripts/suggest.py';

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

const BATCH = Math.max(1, Number(opt('--batch')) || 12);
const ONLY_SITE = opt('--site');
const NO_AUTOCOMPLETE = args.includes('--no-autocomplete');
const PRINT_BATCH = args.includes('--print-batch');
const DRY_RUN = args.includes('--dry-run');
const DATE = opt('--date') || localDate();
const MIN_IMPRESSIONS = Math.max(1, Number(opt('--min-impressions')) || 15);
/* 2026-12-08 起：只维护「有量且还在维护」的老站。
   PV 取台账(自动化)的 PV(30d)，状态取生命周期状态；加码/维持都算在维护。
   观察中/不再维护不投入；PV≤100 的低量站也不投入（避免把产能花在没量的站）。 */
const MIN_PV = Math.max(0, Number(opt('--min-pv')) || 100);
const MAINTAIN_STATUSES = new Set(
  String(opt('--status') || '加码,维持').split(',').map((x) => x.trim()).filter(Boolean),
);
const MAX_AUTOCOMPLETE_SEEDS = Math.max(1, Number(opt('--max-seeds')) || 6);

/* ─── 基础工具 ─────────────────────────────────────────────────── */

function localDate(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}

function normHost(s) {
  return String(s || '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/.*$/, '')
    .toLowerCase();
}

function esc(s) {
  return String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

/* ─── 站点枚举与轮转 ───────────────────────────────────────────── */

function listSites() {
  return fs
    .readdirSync(REPO, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.endsWith('wiki'))
    .map((d) => d.name)
    .filter((name) => fs.existsSync(path.join(REPO, name, 'content', 'guides')))
    .filter((name) => fs.existsSync(path.join(REPO, name, 'lib', 'schema.ts')))
    .sort();
}

/* 台账(自动化) 提供 PV(30d) 与生命周期状态；读不到就报不可判定，不猜。 */
function readLedger() {
  const table = resolveLedgerTable({ cwd: REPO });
  const data = lark(
    ['base', '+record-list', '--base-token', 'Zl7cb6Bz9ajsPdsQRbRci1QZnkg',
      '--table-id', table.id, '--format', 'json', '--limit', '200', '--offset', '0'],
    { cwd: REPO },
  );
  const fields = data.fields ?? [];
  const byHost = new Map();
  for (const cells of data.data ?? []) {
    const row = {};
    fields.forEach((name, c) => {
      const v = cellScalar(cells[c]);
      row[name] = v == null ? '' : String(v);
    });
    const host = String(row['站点'] ?? '').trim().toLowerCase();
    if (host) byHost.set(host, row);
  }
  return { table, byHost };
}

function pvOf(row) {
  const raw = String(row?.['PV(30d)'] ?? '').replace(/,/g, '').trim();
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function maintainEligible(sites, ledger) {
  const eligible = [];
  const excluded = { noRow: 0, lowPv: 0, status: 0, noPv: 0 };
  for (const site of sites) {
    const row = ledger.byHost.get(ledgerHostOfDir(site));
    if (!row) { excluded.noRow++; continue; }
    const pv = pvOf(row);
    if (pv == null) { excluded.noPv++; continue; }
    if (pv <= MIN_PV) { excluded.lowPv++; continue; }
    const status = String(row['生命周期状态'] ?? '').trim();
    if (!MAINTAIN_STATUSES.has(status)) { excluded.status++; continue; }
    eligible.push({ site, pv, status });
  }
  return { eligible, excluded };
}

function pickBatch(eligible, state) {
  if (ONLY_SITE) return eligible.filter((e) => e.site === ONLY_SITE);
  return [...eligible]
    .sort((a, b) => {
      const la = state.sites?.[a.site]?.lastProcessed || '';
      const lb = state.sites?.[b.site]?.lastProcessed || '';
      if (la !== lb) return la < lb ? -1 : 1; // 最久没处理的优先
      return b.pv - a.pv; // 同一天没处理过，PV 高的优先
    })
    .slice(0, BATCH);
}

/* ─── 词过滤与打分 ─────────────────────────────────────────────── */

const SOURCE_WORDS = new Set([
  'reddit', 'youtube', 'steam', 'discord', 'twitch', 'forum', 'wiki', 'fandom',
  'ps5', 'ps4', 'xbox', 'switch', 'pc', 'download', 'release', 'review',
  'gameplay', 'trailer', 'price', 'buy', 'sale', 'demo', 'update', 'patch',
]);

const INTENT_RE =
  /\b(guide|walkthrough|tier|list|best|build|builds|codes?|map|location|locations|how|why|can|worth|vs|puzzle|boss|ending|secret|recipe|craft|crafting|resource|farm|calculator|tracker|interactive|wiki|explained)\b/i;

const PLATFORM_RE = /^(when|what time|is it out|release date|release time|preload|download|steam deck|ps5|xbox|switch)\b/i;

const BRAND_STOP = new Set(['wiki', 'guide', 'game', 'the', 'of', 'and']);

function brandOnly(query, gameName, siteName) {
  const brand = new Set([...tokensOf(gameName), ...tokensOf(siteName), ...BRAND_STOP]);
  const q = tokensOf(query);
  return q.length > 0 && q.every((t) => brand.has(t));
}

function usefulQuery(query, gameName, siteName) {
  const q = String(query || '').trim().toLowerCase();
  if (q.length < 3 || q.length > 90) return false;
  const toks = tokensOf(q);
  if (toks.length < 2 || toks.length > 10) return false;
  if (toks.some((t) => SOURCE_WORDS.has(t))) return false;
  if (PLATFORM_RE.test(q)) return false;
  if (brandOnly(q, gameName, siteName)) return false;
  return true;
}

function scoreGsc(impressions, position, level) {
  const pos = Number(position) || 100;
  const posFactor = pos >= 4 && pos <= 30 ? 1 + (30 - pos) / 30 : 0.4;
  const coverageWeight = level == null ? 1 : level === 'body' ? 0.7 : 0.5;
  return Math.round(Math.max(1, impressions) * posFactor * coverageWeight);
}

function scoreSuggestion(query, gameName) {
  const q = query.toLowerCase();
  let score = 25;
  if (INTENT_RE.test(q)) score += 15;
  if (q.startsWith('how') || q.startsWith('why') || q.startsWith('what') || q.startsWith('is')) score += 5;
  if (gameName && q.includes(String(gameName).toLowerCase())) score += 5;
  return score;
}

/* ─── 谷歌下拉 ─────────────────────────────────────────────────── */

function parseSuggestOutput(text) {
  const out = new Map();
  let current = null;
  for (const raw of String(text || '').split('\n')) {
    const line = raw.trim();
    const m = line.match(/^##\s+(.+?)（(\d+)\s*条）/);
    if (m) {
      current = m[1].trim();
      out.set(current, []);
      continue;
    }
    if (!current || !line || line.startsWith('!!')) continue;
    out.get(current).push(line.replace(/^[-*]\s*/, ''));
  }
  return out;
}

function googleSuggest(seeds) {
  if (!seeds.length) return { map: new Map(), error: null };
  try {
    const text = execFileSync('python3', [SUGGEST_PY, ...seeds], {
      encoding: 'utf8',
      timeout: 120_000,
      maxBuffer: 4 * 1024 * 1024,
    });
    return { map: parseSuggestOutput(text), error: null };
  } catch (e) {
    return { map: new Map(), error: String(e.message || e).slice(0, 200) };
  }
}

/* ─── 单站分析 ─────────────────────────────────────────────────── */

/**
 * 多个页面都提到同一个词时，选「主题最匹配」的那一页，而不是数组里第一个命中的。
 * 2026-12-03 首跑：`godzilla ... tier list` 同时命中 all-characters-guide（正文提过）
 * 和 tier-list-guide（slug/title 就是 tier list），旧逻辑选了前者，补节会补错页。
 */
function bestCoverage(tokens, pages) {
  let best = { level: null, page: null, score: -1 };
  for (const p of pages) {
    let level = null;
    if (coversTokens(p.haystack, p.tokens, tokens)) level = 'meta';
    else if (coversTokens(p.headingText, p.headingTokens, tokens)) level = 'heading';
    else if (coversTokens(p.bodyText, p.bodyTokens, tokens)) level = 'body';
    if (!level) continue;
    const metaOverlap = tokens.filter((t) => p.haystack.includes(t)).length;
    const score = (level === 'meta' ? 30 : level === 'heading' ? 20 : 10) + metaOverlap * 2;
    if (score > best.score) best = { level, page: p, score };
  }
  return { level: best.level, page: best.page };
}


function analyzeSite(site, gsc, state) {
  const siteDir = path.join(REPO, site);
  const host = ledgerHostOfDir(site);
  const gameName = gameNameOf(siteDir) || '';
  const siteName = siteNameOf(siteDir) || '';
  const pages = indexSitePages(siteDir);
  const tasks = [];
  const gaps = [];

  const queries = Array.isArray(gsc?.queries) ? gsc.queries : [];
  for (const row of queries) {
    const impressions = Number(row.impressions) || 0;
    const position = Number(row.position) || 0;
    if (impressions < MIN_IMPRESSIONS || position < 4 || position > 30) continue;
    const query = String(row.query || '').trim();
    if (!usefulQuery(query, gameName, siteName)) continue;

    const { level, page } = bestCoverage(tokensOf(query), pages);
    if (level === 'meta') continue; // 已有独立页，跳过

    const action = level == null ? 'new-page' : 'add-section';
    const task = {
      site,
      host,
      type: 'gsc-gap',
      source: 'gsc',
      query,
      impressions,
      clicks: Number(row.clicks) || 0,
      ctr: Number(row.ctr) || 0,
      position: Number(position.toFixed(2)),
      coverage: level || 'none',
      action,
      targetPage: page?.slug || '',
      score: scoreGsc(impressions, position, level),
    };
    tasks.push(task);
    gaps.push(task);
  }

  // 弱页 → 改 title/description（2026-12-28 加）
  // 与 gsc-weak-pages.mjs 同源判定（lib/weak-pages.mjs）：排得上但 CTR < 同桶中位数×0.5。
  // 之前弱页报告每天生成但没有任何消费者，93 条「改 title」待办躺了 2 个月。
  // 只看 content/guides 的页（/guides/<slug>）；静态页（/、/faq 等）不在改 title 范围。
  const guideSlugs = new Set(fs.existsSync(path.join(siteDir, 'content', 'guides')) ? fs.readdirSync(path.join(siteDir, 'content', 'guides')).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')) : []);
  for (const w of weakPageTasks(gsc)) {
    const m = String(w.page || '').match(/^\/guides\/([^/]+)$/);
    if (!m) continue;
    const slug = m[1];
    if (!guideSlugs.has(slug)) continue; // 本地没有这个页（旧 slug / 已删），不派改标题
    tasks.push({
      site,
      host,
      type: 'weak-page',
      source: 'gsc',
      query: w.query && w.query !== '—' ? w.query : '',
      impressions: w.impressions,
      clicks: w.clicks,
      ctr: Number((w.ctr * 100).toFixed(2)),
      position: Number(w.position.toFixed(2)),
      coverage: 'meta',
      action: 'rewrite-title',
      targetPage: slug,
      score: Math.round(Math.max(1, w.impressions) * (w.ratio != null ? Math.max(0.5, 1 - w.ratio) : 0.5)),
    });
  }

  // 移动端 CTR 差距（2027-01-01 加，GSC device 维度；lib/weak-pages.mjs 同源）
  // 手机 SERP 标题约 60 字符被截断 → mobile CTR 远低于 desktop；动作：主词前置 / 缩短 title。
  // 与 weak-page 同一页时：若已派了 weak-page（整体 CTR 低），不再重复派 device 任务。
  const weakTargets = new Set(tasks.filter((t) => t.type === 'weak-page').map((t) => t.targetPage));
  for (const g of deviceGapTasks(gsc)) {
    const m = String(g.page || '').match(/^\/guides\/([^/]+)$/);
    if (!m) continue;
    const slug = m[1];
    if (!guideSlugs.has(slug)) continue;
    if (weakTargets.has(slug)) continue; // 已在 weak-page 里（整体弱），不重复
    tasks.push({
      site,
      host,
      type: 'weak-page-device',
      source: 'gsc',
      device: 'mobile',
      query: '',
      impressions: g.mobileImpressions,
      clicks: g.mobileClicks,
      ctr: Number((g.mobileCtr * 100).toFixed(2)),
      position: null,
      coverage: 'meta',
      action: 'rewrite-title',
      targetPage: slug,
      mobileCtr: Number((g.mobileCtr * 100).toFixed(2)),
      desktopCtr: Number((g.desktopCtr * 100).toFixed(2)),
      score: Math.round(Math.max(1, g.mobileImpressions) * Math.max(0.3, g.desktopCtr - g.mobileCtr)),
    });
  }

  // 谷歌下拉：游戏名 + 站内高曝光 query（最多 6 个种子）
  let autocompleteError = null;
  let suggestions = 0;
  if (!NO_AUTOCOMPLETE && gameName) {
    const seeds = [gameName];
    for (const row of [...queries].sort((a, b) => (b.impressions || 0) - (a.impressions || 0))) {
      if (seeds.length >= MAX_AUTOCOMPLETE_SEEDS) break;
      const q = String(row.query || '').trim();
      if (!q || !usefulQuery(q, gameName, siteName)) continue;
      if (!seeds.includes(q)) seeds.push(q);
    }
    const { map, error } = googleSuggest(seeds);
    autocompleteError = error;
    for (const [seed, words] of map) {
      for (const query of words) {
        suggestions += 1;
        const q = query.trim();
        if (q.toLowerCase() === seed.toLowerCase()) continue;
        if (!usefulQuery(q, gameName, siteName)) continue;
        if (!INTENT_RE.test(q)) continue;
        const { level, page } = bestCoverage(tokensOf(q), pages);
        if (level === 'meta') continue;
        tasks.push({
          site,
          host,
          type: 'autocomplete',
          source: 'suggest',
          seed,
          query: q,
          impressions: null,
          clicks: null,
          ctr: null,
          position: null,
          coverage: level || 'none',
          action: level == null ? 'new-page' : 'add-section',
          targetPage: page?.slug || '',
          score: scoreSuggestion(q, gameName),
        });
      }
    }
  }

  // 去重：同一站同一 query 只留分最高的。
  // weak-page 不去重（改标题和补内容是两回事，query 撞上同一个词是常态 ——
  // 比如 stages 页「two largest cities」既是漏点又是弱页，两个动作都要做）。
  const byQuery = new Map();
  for (const t of tasks) {
    if (t.type === 'weak-page' || t.type === 'weak-page-device') { byQuery.set(`${t.site}||${t.type}||page||${t.targetPage}||${t.query.toLowerCase()}`, t); continue; }
    const key = `${t.site}||${t.query.toLowerCase()}`;
    const prev = byQuery.get(key);
    if (!prev || t.score > prev.score) byQuery.set(key, t);
  }
  const deduped = [...byQuery.values()].sort((a, b) => b.score - a.score);

  return {
    site,
    host,
    gameName,
    siteName,
    gscStatus: gsc?.status || 'missing',
    gscImpressions: Number(gsc?.totals?.impressions) || 0,
    pages: pages.length,
    queries: queries.length,
    gaps: gaps.length,
    suggestions,
    autocompleteError,
    tasks: deduped,
    lastProcessed: state.sites?.[site]?.lastProcessed || '',
  };
}

/* ─── 报告 ─────────────────────────────────────────────────────── */

function renderReport(result) {
  const { date, batch, sites, tasks } = result;
  const lines = [];
  lines.push(`# 旧站维护队列 ${date}`);
  lines.push('');
  lines.push(`- 本批站点：${batch.length} 个（${(Array.isArray(batch) ? batch : batch.map((b) => b.site)).join(', ')}）`);
  lines.push(`- 任务总数：${tasks.length}`);
  lines.push(`- GSC 窗口：${result.window?.start || '?'} → ${result.window?.end || '?'}`);
  lines.push(`- 生成时间：${new Date().toISOString()}`);
  lines.push('');
  lines.push('## 优先任务 Top 30');
  lines.push('');
  lines.push('| # | 站点 | 类型 | 关键词 | 曝光 | 排名 | 覆盖 | 动作 | 目标页 | 分数 |');
  lines.push('|---|---|---|---|---:|---:|---|---|---|---:|');
  tasks.slice(0, 30).forEach((t, i) => {
    lines.push(
      `| ${i + 1} | ${esc(t.site)} | ${t.type} | ${esc(t.query)} | ${t.impressions ?? '-'} | ${t.position ?? '-'} | ${t.coverage} | ${t.action} | ${esc(t.targetPage || '-')} | ${t.score} |`,
    );
  });
  lines.push('');
  lines.push('## 分站摘要');
  lines.push('');
  lines.push('| 站点 | 游戏名 | PV(30d) | 状态 | GSC | 曝光 | 页面数 | 缺口 | 下拉数 | 任务数 | 下拉错误 |');
  lines.push('|---|---|---:|---|---|---:|---:|---:|---:|---:|---|');
  for (const s of sites) {
    lines.push(
      `| ${esc(s.site)} | ${esc(s.gameName || '-')} | ${s.pv ?? '-'} | ${s.lifeStatus ?? '-'} | ${s.gscStatus} | ${s.gscImpressions} | ${s.pages} | ${s.gaps} | ${s.suggestions} | ${s.tasks.length} | ${s.autocompleteError ? esc(s.autocompleteError) : '-'} |`,
    );
  }
  lines.push('');
  lines.push('## 规则');
  lines.push('');
  lines.push('- `new-page`：站内没有这个话题，建新页。');
  lines.push('- `add-section`：已有页但缺这一节，在原页补 H2/H3，不要新开页。');
  lines.push('- `rewrite-title`（type=weak-page）：页面排得上但 CTR < 同排名桶中位数×0.5 → 改该页 frontmatter 的 title/description（≤60 / 140–160 字符），让标题命中 `query` 列的词；正文已有对应内容时不要改正文。');
  lines.push('- `rewrite-title`（type=weak-page-device，device=mobile）：mobile CTR 明显低于 desktop（< ×0.6 且差 ≥1 个点）→ 手机 SERP 把 title 截断了；把主词前置 / 缩短 title（≤60），description 同步，正文不改。');
  lines.push('- GSC 曝光只证明有人搜，不证明游戏里有这个东西；写页前按双源规则核实。');
  lines.push('- 下拉词没有绝对搜索量，只作补充线索，优先级低于 GSC 缺口。');
  lines.push('');
  return lines.join('\n');
}

/* ─── 主流程 ───────────────────────────────────────────────────── */

function main() {
  const raw = readJson(RAW_FILE, { sites: {}, window: {} });
  const state = readJson(STATE_FILE, { sites: {}, lastRun: '' });
  const gscByHost = new Map(
    Object.entries(raw.sites || {}).map(([k, v]) => [normHost(k), v]),
  );

  const allSites = listSites();
  let ledger;
  try {
    ledger = readLedger();
  } catch (e) {
    console.error(`✗ 读台账失败，本轮维护不可判定：${e.message}`);
    process.exit(2);
  }
  const { eligible, excluded } = maintainEligible(allSites, ledger);
  const batch = pickBatch(eligible, state);

  // 供 daily-maintenance.sh 先拉「今天这一批」的 GSC；不分析、不写文件。
  if (PRINT_BATCH) {
    console.log(batch.map((b) => b.site).join('\n'));
    return;
  }

  if (!batch.length) {
    const result = {
      date: DATE,
      generatedAt: new Date().toISOString(),
      window: raw.window || null,
      batch: [],
      sites: [],
      tasks: [],
      filter: { minPv: MIN_PV, statuses: [...MAINTAIN_STATUSES], excluded },
    };
    const outDir = path.join(OUT_ROOT, DATE);
    fs.mkdirSync(outDir, { recursive: true });
    writeJson(path.join(outDir, 'queue.json'), result);
    fs.writeFileSync(path.join(outDir, 'report.md'), renderReport(result));
    console.log(
      `今日无符合条件的站点（PV>${MIN_PV} 且 生命周期状态 ∈ ${[...MAINTAIN_STATUSES].join('/')}）` +
        ` ｜ 台账缺行 ${excluded.noRow} / PV 不可判定 ${excluded.noPv} / PV 不足 ${excluded.lowPv} / 状态不符 ${excluded.status}`,
    );
    return;
  }

  const analyzed = [];
  for (const b of batch) {
    const host = ledgerHostOfDir(b.site);
    const gsc = gscByHost.get(host) || null;
    const row = analyzeSite(b.site, gsc, state);
    row.pv = b.pv;
    row.lifeStatus = b.status;
    analyzed.push(row);
  }

  const tasks = analyzed
    .flatMap((s) => s.tasks)
    .sort((a, b) => b.score - a.score);

  const result = {
    date: DATE,
    generatedAt: new Date().toISOString(),
    window: raw.window || null,
    batch: batch.map((b) => b.site),
    sites: analyzed,
    tasks,
    filter: { minPv: MIN_PV, statuses: [...MAINTAIN_STATUSES], excluded },
  };

  const outDir = path.join(OUT_ROOT, DATE);
  fs.mkdirSync(outDir, { recursive: true });
  writeJson(path.join(outDir, 'queue.json'), result);
  fs.writeFileSync(path.join(outDir, 'report.md'), renderReport(result));

  if (!DRY_RUN) {
    state.lastRun = DATE;
    state.sites = state.sites || {};
    for (const s of analyzed) {
      state.sites[s.site] = {
        /* 2026-12-08 起存完整时间：一天多轮时同一天内也能区分先后，
           否则同一天处理过的站 lastProcessed 相同，排序退化成按 PV，低 PV 站会饿死。 */
        lastProcessed: new Date().toISOString(),
        lastTasks: s.tasks.length,
        lastGscStatus: s.gscStatus,
      };
    }
    writeJson(STATE_FILE, state);
  }

  console.log(`维护队列：${path.join(outDir, 'queue.json')}`);
  console.log(`报告：${path.join(outDir, 'report.md')}`);
  console.log(`本批 ${batch.length} 站，任务 ${tasks.length} 条（Top 5）：`);
  for (const t of tasks.slice(0, 5)) {
    console.log(`  ${t.score}\t${t.site}\t${t.action}\t${t.query}\t曝光=${t.impressions ?? '-'}\t覆盖=${t.coverage}`);
  }
}

main();
