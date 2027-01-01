#!/usr/bin/env node
/**
 * GSC 拉数 —— 把 Search Console 的曝光/点击落成本地文件，供缺口词与弱页报告使用。
 *
 *   node scripts/gsc-pull.mjs                      # 全部站（仓库根目录下 *wiki）
 *   node scripts/gsc-pull.mjs --site aincradwiki   # 单站
 *   node scripts/gsc-pull.mjs --days 28            # 窗口天数，默认 28
 *
 * 输出：
 *   logs/gsc-raw.json    机读数据（缺口词/弱页脚本只读它，不重复打 API）
 *   logs/gsc-report.md   总览表 + 无权限站 + 出错站
 *
 * 三个口径写死在这里，改之前先看 docs/STRATEGY-数据接口接入.md 6.5 / 6.6：
 *   1. 窗口截止日 = 今天 - 2 天。GSC 数据延迟 2-3 天，把今天算进去只会拉到一个
 *      永远为空的末日，指标被稀释。
 *   2. 403 = 这个 Google 账号下**没有**该属性（2026-11-04 实测 8 个 8–9 月老站属于这种情况：
 *      台账填了 `GSC=是`，但当年很可能只复制了验证文件、后台根本没建属性）。
 *      标记 forbidden 后继续跑下一站，MUST NOT 因为几个站没权限就中断整批。
 *   3. 取不到数据一律写 null + 状态标记，MUST NOT 当 0 —— 0 会被下游当成
 *      「有站、没曝光」，进而误判成该止损。
 */

import fs from 'node:fs';
import path from 'node:path';
import { GscAuthError, searchAnalytics, siteUrlOf } from './lib/gsc.mjs';
import { ledgerHostOfDir } from './lib/month-ledger.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const AGENT_DIR = path.join(REPO, 'logs');

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

const SITE_ARG = opt('--site');
const DAYS = Math.max(1, Number(opt('--days')) || 28);
const ROW_LIMIT = 25_000; // GSC 单次上限
const MAX_PAGES = 5; // 翻 5 页还翻不完说明取数姿势不对，别继续烧配额
const SLEEP_MS = 120; // 请求间隔，避免触发每分钟配额

/* ─── 日期（本地时区，不做时区换算） ────────────────────────────── */

function ymd(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDays(dateStr, n) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + n);
  return ymd(d);
}

const today = new Date();
const endDate = ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2));
const startDate = addDays(endDate, -(DAYS - 1));
const prevEnd = addDays(startDate, -1);
const prevStart = addDays(prevEnd, -(DAYS - 1));

/* ─── 站点清单 ──────────────────────────────────────────────────── */

function listSiteDirs() {
  return fs
    .readdirSync(REPO, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name.endsWith('wiki'))
    .map((e) => e.name)
    .sort();
}

function resolveSiteDir(arg) {
  const candidates = [arg, `${arg}wiki`];
  for (const c of candidates) {
    const dir = path.join(REPO, c);
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) return c;
  }
  return null;
}

/* ─── 取数 ──────────────────────────────────────────────────────── */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 单次 searchanalytics.query，带 120ms 节流。 */
async function query(siteUrl, dimensions, start, end, startRow = 0) {
  await sleep(SLEEP_MS);
  return searchAnalytics(siteUrl, {
    startDate: start,
    endDate: end,
    dimensions,
    rowLimit: ROW_LIMIT,
    startRow,
  });
}

/** 按维度取全部行，最多翻 MAX_PAGES 页。 */
async function fetchDims(siteUrl, dimensions, start, end) {
  const rows = [];
  for (let page = 0; page < MAX_PAGES; page++) {
    const data = await query(siteUrl, dimensions, start, end, page * ROW_LIMIT);
    const batch = data.rows ?? [];
    rows.push(...batch);
    if (batch.length < ROW_LIMIT) break;
    if (page === MAX_PAGES - 1) {
      console.warn(`  ⚠️ ${dimensions.join('+')} 翻到 ${MAX_PAGES} 页仍未取完，已截断`);
    }
  }
  return rows;
}

/**
 * 把 GSC 返回的行聚合成总数。
 * 没有行 → null（不是 0）。position 按 impressions 加权 —— 直接平均会让
 * 一条 1 次曝光的第 1 名把整站平均排名拉高。
 */
function sumRows(rows) {
  if (!rows.length) return null;
  let clicks = 0;
  let impressions = 0;
  let weighted = 0;
  for (const r of rows) {
    clicks += r.clicks ?? 0;
    impressions += r.impressions ?? 0;
    weighted += (r.position ?? 0) * (r.impressions ?? 0);
  }
  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : 0,
    position: impressions ? weighted / impressions : 0,
  };
}

const metricRow = (r) => ({
  clicks: r.clicks ?? 0,
  impressions: r.impressions ?? 0,
  ctr: r.ctr ?? 0,
  position: r.position ?? 0,
});

/** 拉一个站。403 是「这个账号没权限」，属正常业务状态，不抛给上层。 */
async function pullSite(dir) {
  const host = ledgerHostOfDir(dir);
  const siteUrl = siteUrlOf(host);
  const base = {
    siteUrl,
    status: 'ok',
    error: null,
    window: { start: startDate, end: endDate },
    totals: null,
    totalsPrev: null,
    daily: [],
    queries: [],
    pages: [],
    pairs: [],
    devices: [],
    pageDevices: [],
  };

  try {
    const dateRows = await fetchDims(siteUrl, ['date'], startDate, endDate);
    const queryRows = await fetchDims(siteUrl, ['query'], startDate, endDate);
    const pageRows = await fetchDims(siteUrl, ['page'], startDate, endDate);
    const pairRows = await fetchDims(siteUrl, ['query', 'page'], startDate, endDate);
    const deviceRows = await fetchDims(siteUrl, ['device'], startDate, endDate);
    const pageDeviceRows = await fetchDims(siteUrl, ['page', 'device'], startDate, endDate);
    const prevRows = await fetchDims(siteUrl, ['date'], prevStart, prevEnd);

    const empty = !dateRows.length && !queryRows.length && !pageRows.length && !pairRows.length;
    return {
      ...base,
      status: empty ? 'no-data' : 'ok',
      totals: sumRows(dateRows),
      totalsPrev: sumRows(prevRows),
      daily: dateRows.map((r) => ({ date: r.keys?.[0] ?? '', ...metricRow(r) })),
      queries: queryRows.map((r) => ({ query: r.keys?.[0] ?? '', ...metricRow(r) })),
      pages: pageRows.map((r) => ({ page: r.keys?.[0] ?? '', ...metricRow(r) })),
      pairs: pairRows.map((r) => ({
        query: r.keys?.[0] ?? '',
        page: r.keys?.[1] ?? '',
        ...metricRow(r),
      })),
      devices: deviceRows.map((r) => ({ device: r.keys?.[0] ?? '', ...metricRow(r) })),
      pageDevices: pageDeviceRows.map((r) => ({
        page: r.keys?.[0] ?? '',
        device: r.keys?.[1] ?? '',
        ...metricRow(r),
      })),
    };
  } catch (err) {
    if (err instanceof GscAuthError) throw err; // token 失效 → 立刻停，绝不吞
    if (/HTTP 403/.test(err.message)) {
      return { ...base, status: 'forbidden', error: err.message };
    }
    return { ...base, status: 'error', error: err.message };
  }
}

/* ─── 报告 ──────────────────────────────────────────────────────── */

const pct = (v) => (v == null ? '—' : `${(v * 100).toFixed(2)}%`);
const num = (v) => (v == null ? '—' : v.toLocaleString('en-US'));
const pos = (v) => (v == null ? '—' : v.toFixed(1));

/** 曝光环比；对照窗缺失或为 0 时不编造百分比。 */
function mom(cur, prev) {
  if (cur == null || prev == null || prev === 0) return '—';
  const v = (cur - prev) / prev;
  return `${v >= 0 ? '+' : ''}${(v * 100).toFixed(1)}%`;
}

function writeReport(results) {
  const lines = [];
  lines.push('# GSC 总览');
  lines.push('');
  lines.push(`- 数据窗口：${startDate} → ${endDate}（${DAYS} 天）`);
  lines.push(`- 对照窗口：${prevStart} → ${prevEnd}（${DAYS} 天）`);
  lines.push(`- 拉取时间：${new Date().toISOString()}`);
  lines.push('- 数据来自 GSC API，未估算；`—` = 该窗口没有数据或没有权限，不是 0。');
  lines.push('- 分批拉取时各站窗口可能不同；`logs/gsc-raw.json` 里每个站有自己的 `window` 字段。');
  lines.push('');
  lines.push('| 站点 | 状态 | 曝光 | 点击 | CTR | 平均排名 | 曝光环比 |');
  lines.push('|---|---|---|---|---|---|---|');

  // 有数据的站按曝光降序，其余按域名排，方便一眼扫到异常的
  const sorted = [...results].sort((a, b) => {
    const ai = a.totals?.impressions ?? -1;
    const bi = b.totals?.impressions ?? -1;
    return bi - ai || a.host.localeCompare(b.host);
  });
  for (const r of sorted) {
    const t = r.totals;
    lines.push(
      `| ${r.host} | ${r.status} | ${num(t?.impressions)} | ${num(t?.clicks)} | ${pct(t?.ctr)} | ${pos(t?.position)} | ${mom(t?.impressions, r.totalsPrev?.impressions)} |`,
    );
  }

  const forbidden = results.filter((r) => r.status === 'forbidden');
  const errored = results.filter((r) => r.status === 'error');
  const noData = results.filter((r) => r.status === 'no-data');
  const ok = results.filter((r) => r.status === 'ok');

  lines.push('');
  lines.push(`合计：ok ${ok.length} / no-data ${noData.length} / forbidden ${forbidden.length} / error ${errored.length}`);
  lines.push('');

  lines.push('## 无权限的站');
  lines.push('');
  if (!forbidden.length) lines.push('无。');
  else {
    lines.push('GSC 返回 403：这个 Google 账号不是该属性的用户 —— 后台没建这个属性，或建在了别的账号下。');
    lines.push(
      '2026-11-04 排查 8 个 8–9 月老站的结论是**前者**：用户确认是同一个账号，' +
        '验证文件 56 站同名同文件，当年很可能只部署了文件、后台没建属性。',
    );
    lines.push('');
    for (const r of forbidden) lines.push(`- ${r.host}`);
  }
  lines.push('');

  lines.push('## 出错的站');
  lines.push('');
  if (!errored.length) lines.push('无。');
  else {
    for (const r of errored) lines.push(`- ${r.host}：${r.error}`);
  }
  lines.push('');

  fs.mkdirSync(AGENT_DIR, { recursive: true });
  const out = path.join(AGENT_DIR, 'gsc-report.md');
  fs.writeFileSync(out, `${lines.join('\n')}\n`);
  return out;
}

/* ─── main ──────────────────────────────────────────────────────── */

async function main() {
  let dirs;
  if (SITE_ARG) {
    const dir = resolveSiteDir(SITE_ARG);
    if (!dir) {
      console.error(`✗ 找不到站点目录：${SITE_ARG}（仓库根目录下没有 ${SITE_ARG} 或 ${SITE_ARG}wiki）`);
      process.exit(2);
    }
    dirs = [dir];
  } else {
    dirs = listSiteDirs();
  }

  console.log(`GSC 拉数：${dirs.length} 个站，窗口 ${startDate} → ${endDate}（对照 ${prevStart} → ${prevEnd}）\n`);

  const sites = {};
  const results = [];
  let consecutiveError = null; // { message, count } 连续同一错误计数
  let aborted = 0;

  for (let i = 0; i < dirs.length; i++) {
    const dir = dirs[i];
    const host = ledgerHostOfDir(dir);
    let r;
    try {
      r = await pullSite(dir);
    } catch (err) {
      if (err instanceof GscAuthError) {
        // 停止条件：token 失效不重试、不自己跑授权，原样报出来让人处理
        console.error(`\n✗ GSC 授权失效，已停止（已完成 ${i}/${dirs.length} 站）`);
        console.error(`  ${err.message}`);
        if (err.hint) console.error(`\n${err.hint}`);
        process.exit(1);
      }
      // pullSite 已把非 auth 错误转成 status:'error'，这里只兜底意料外的异常
      r = {
        siteUrl: siteUrlOf(host),
        status: 'error',
        error: err.message,
        totals: null,
        totalsPrev: null,
        daily: [],
        queries: [],
        pages: [],
        pairs: [],
      };
    }

    r.host = host;
    sites[host] = (({ host: _h, ...rest }) => rest)(r);
    results.push(r);

    const t = r.totals;
    console.log(
      `[${i + 1}/${dirs.length}] ${r.status.padEnd(10)} ${host.padEnd(36)} ${
        t ? `曝光 ${t.impressions} / 点击 ${t.clicks}` : '无数据'
      }`,
    );

    if (r.status === 'error') {
      const message = r.error ?? '未知错误';
      if (consecutiveError?.message === message) consecutiveError.count++;
      else consecutiveError = { message, count: 1 };
      if (consecutiveError.count >= 3) {
        // 停止条件：连续 3 个站同一个非 403 错误，多半是系统性问题（配额/接口变更），
        // 继续跑只是烧配额
        aborted = dirs.length - (i + 1);
        console.error(`\n✗ 连续 3 个站报同一个错误，已停止：${message}`);
        console.error(`  剩余 ${aborted} 站未拉取。修好后重跑：node scripts/gsc-pull.mjs`);
        break;
      }
    } else {
      consecutiveError = null;
    }
  }

  // --site 只重拉一个站，但 raw 是**整批**分析的输入：直接覆盖会让其余站从
  // gsc-gaps / gsc-weak-pages 里静默消失（2026-11-04 实际踩到，报告只剩 1 站）。
  // 2026-12-03 起维护任务按天分批拉：窗口每天会变一天，不能再用「同窗口才合并」
  // 的旧条件，否则每天第一站都会把整份 raw 替换掉。现在一律按站点合并，每个站
  // 记录自己的 window；全局 window 只表示「最近一次拉取」。
  fs.mkdirSync(AGENT_DIR, { recursive: true });
  const rawPath = path.join(AGENT_DIR, 'gsc-raw.json');
  let sitesOut = sites;
  let note = '';
  if (SITE_ARG && fs.existsSync(rawPath)) {
    try {
      const prev = JSON.parse(fs.readFileSync(rawPath, 'utf8'));
      sitesOut = { ...prev.sites, ...sites };
      note = `（合并进已有快照，共 ${Object.keys(sitesOut).length} 站；各站窗口见 window 字段）`;
    } catch {
      note = '（已有快照读取失败，仅写本次站点）';
    }
  }

  const raw = {
    generatedAt: new Date().toISOString(),
    window: { start: startDate, end: endDate },
    prevWindow: { start: prevStart, end: prevEnd },
    sites: sitesOut,
  };
  fs.writeFileSync(rawPath, `${JSON.stringify(raw, null, 2)}\n`);
  // 报告永远按合并后的全量出，否则单站重拉会让总览表退化成一行
  const reportPath = writeReport(
    Object.entries(sitesOut).map(([host, s]) => ({ host, ...s })),
  );

  const counts = { ok: 0, 'no-data': 0, forbidden: 0, error: 0 };
  for (const r of results) counts[r.status]++;
  console.log(
    `\n✓ 已写 ${path.relative(REPO, rawPath)}（本次 ${results.length} 站）与 ${path.relative(REPO, reportPath)}${note}`,
  );
  console.log(
    `  汇总：ok ${counts.ok} / no-data ${counts['no-data']} / forbidden ${counts.forbidden} / error ${counts.error}${
      aborted ? `（${aborted} 站未拉取）` : ''
    }`,
  );

  if (counts.forbidden) {
    console.log(`  无权限 ${counts.forbidden} 站：node scripts/gsc-auth.mjs --status 查看明细`);
  }
}

main().catch((err) => {
  console.error(`\n✗ ${err.message}`);
  if (err.hint) console.error(`\n${err.hint}`);
  process.exit(1);
});
