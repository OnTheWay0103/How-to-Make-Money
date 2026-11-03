#!/usr/bin/env node
/**
 * 读 Adsterra Publisher API（**只读**，该接口没有任何创建端点）。
 *
 *   base    https://api3.adsterratools.com/publisher
 *   auth    X-API-Key: <token>（publishers.adsterra.com → Settings → API）
 *   端点    /domains.json  已登记域名，`{ id, title }`
 *           /stats.json    按 `group_by[]=domain` 聚合，行是
 *                          `{ domain, impression, clicks, ctr, cpm, revenue }`
 *
 * 两个必须记住的坑（都是实测出来的）：
 *
 * 1. `stats.json` 里的 `domain` 是**数字 ID**（`6161330`），域名在 `domains.json`
 *    的 `title` 里。不映射回来，报告只能显示一串数字，也没法跟台账的裸域名列对账。
 * 2. `start_date` → `finish_date` **不能超过 366 天**，超了直接 HTTP 422
 *    `Date range cannot exceed 366 days`。所以「累计营收」必须分片查。
 *
 * 数据起点：2026-10-05。此前所有区间查回来都是空（07/08/09 全月各 0 行，
 * 2026-10-01→10-10 也是 0 行），说明广告线是 10 月初才开始真正投放的。
 * 「累计」因此不能从上线日算 —— 否则会把只挂了 8 天广告的老站算成「两个月零收入」。
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
export const API_BASE = 'https://api3.adsterratools.com/publisher';

/** 单次查询允许的最大天数（服务端校验，超了 422）。 */
export const MAX_RANGE_DAYS = 366;

/**
 * 累计营收的起算日。取 2026-09-01 而不是账号开通日，是因为：
 * Adsterra 实测 2026-10-05 之前没有数据，这个日期能覆盖全部历史并留余量，
 * 同时离今天远小于 366 天，一次分片就够。
 */
export const CUMULATIVE_SINCE = '2026-09-01';

/* ─── Token ───────────────────────────────────────────────────────── */

/** 环境变量优先，其次 `adsterra/.env`（该文件被 `.gitignore` 的 `.env*` 覆盖）。 */
export function loadToken() {
  if (process.env.ADSTERRA_API_KEY) return process.env.ADSTERRA_API_KEY.trim();
  const envFile = path.join(ROOT, 'adsterra', '.env');
  if (!fs.existsSync(envFile)) return null;
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*ADSTERRA_API_KEY\s*=\s*(.+?)\s*$/);
    if (m) return m[1].replace(/^["']|["']$/g, '');
  }
  return null;
}

export function requireToken() {
  const token = loadToken();
  if (token) return token;
  throw new Error(
    [
      '缺少 Adsterra API token。',
      '',
      '在仓库根目录创建 adsterra/.env，写入：',
      '  ADSTERRA_API_KEY=你的token',
      '',
      'Token 获取：publishers.adsterra.com → Settings → API → Generate New Token',
    ].join('\n'),
  );
}

/* ─── HTTP ────────────────────────────────────────────────────────── */

async function apiGet(token, pathname, params = {}) {
  const url = new URL(`${API_BASE}${pathname}`);
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      for (const v of value) url.searchParams.append(`${key}[]`, v);
    } else if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  }
  const res = await fetch(url, {
    headers: { 'X-API-Key': token, Accept: 'application/json' },
  });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = { raw: text.slice(0, 2000) };
  }
  if (!res.ok) {
    const hint =
      res.status === 401 || res.status === 403
        ? '（token 无效或已重新生成，去后台重新 Generate New Token）'
        : '';
    throw new Error(
      `GET ${url.pathname}${url.search} → HTTP ${res.status}${hint}\n${JSON.stringify(body).slice(0, 800)}`,
    );
  }
  return body;
}

function pickItems(body) {
  if (Array.isArray(body)) return body;
  for (const key of ['items', 'data', 'results', 'rows']) {
    if (Array.isArray(body?.[key])) return body[key];
  }
  return [];
}

const num = (v) => {
  const n = typeof v === 'string' ? parseFloat(v) : v;
  return Number.isFinite(n) ? n : 0;
};

/* ─── 日期分片 ────────────────────────────────────────────────────── */

const DAY = 86_400_000;
const fmtDate = (d) => d.toISOString().slice(0, 10);
const parseDate = (s) => new Date(`${s}T00:00:00Z`);

/**
 * 把 `[since, finish]` 切成每段 ≤ max 天的区间（首尾相接，不重叠）。
 * 例：'2026-09-01' → '2026-11-03'，max 366 天 → 一段。
 */
export function chunkRanges(since, finish, max = MAX_RANGE_DAYS) {
  const out = [];
  let cur = parseDate(since);
  const end = parseDate(finish);
  if (Number.isNaN(cur.getTime()) || Number.isNaN(end.getTime())) {
    throw new Error(`日期格式应为 YYYY-MM-DD：${since} / ${finish}`);
  }
  while (cur <= end) {
    const stop = new Date(Math.min(cur.getTime() + (max - 1) * DAY, end.getTime()));
    out.push({ start: fmtDate(cur), finish: fmtDate(stop) });
    cur = new Date(stop.getTime() + DAY);
  }
  return out;
}

/* ─── 对外 ────────────────────────────────────────────────────────── */

/** 一次按域名聚合的查询 → `Map<域名, {impressions, clicks, revenue}>`。 */
async function statsByDomain(token, idToTitle, start, finish) {
  const rows = pickItems(
    await apiGet(token, '/stats.json', {
      start_date: start,
      finish_date: finish,
      group_by: ['domain'],
    }),
  );
  const map = new Map();
  for (const row of rows) {
    const rawDomain = row.domain ?? row.site ?? row.site_domain ?? row.name ?? '(unknown)';
    const domain = idToTitle.get(String(rawDomain)) || String(rawDomain);
    const e = map.get(domain) ?? { impressions: 0, clicks: 0, revenue: 0 };
    e.impressions += num(row.impression ?? row.impressions ?? row.views);
    e.clicks += num(row.clicks ?? row.click);
    e.revenue += num(row.revenue ?? row.income ?? row.earnings);
    map.set(domain, e);
  }
  return map;
}

/**
 * 拉一次 Adsterra 数据，同时给两个口径：
 *   - `byDomain`           近 `days` 天（默认 30）
 *   - `cumulativeByDomain` 自 `CUMULATIVE_SINCE` 起累计（分片查，绕 366 天限制）
 *
 * 返回的 Map 用**域名**做键（`witchspirewiki.vercel.app`），调用方用
 * `siteDirToHost(dir)` 对齐站点目录。
 */
export async function fetchAdsterra({ days = 30, since = CUMULATIVE_SINCE } = {}) {
  const token = requireToken();

  const finishDate = new Date();
  const startDate = new Date(finishDate.getTime() - (Math.max(1, days) - 1) * DAY);
  const windowStart = fmtDate(startDate);
  const windowFinish = fmtDate(finishDate);

  const domainsBody = await apiGet(token, '/domains.json');
  const domains = pickItems(domainsBody);
  const idToTitle = new Map(
    domains.map((d) => [
      String(d.id ?? d.domain_id ?? ''),
      d.title ?? d.name ?? d.domain ?? '',
    ]),
  );

  const byDomain = await statsByDomain(token, idToTitle, windowStart, windowFinish);

  // 累计：逐片查再相加。当前只有一片，账号超过一年后会自动变成多片。
  const chunks = chunkRanges(since, windowFinish);
  const cumulativeByDomain = new Map();
  for (const { start, finish } of chunks) {
    for (const [domain, v] of await statsByDomain(token, idToTitle, start, finish)) {
      const e = cumulativeByDomain.get(domain) ?? { impressions: 0, clicks: 0, revenue: 0 };
      e.impressions += v.impressions;
      e.clicks += v.clicks;
      e.revenue += v.revenue;
      cumulativeByDomain.set(domain, e);
    }
  }

  return {
    domains,
    byDomain,
    cumulativeByDomain,
    window: { start: windowStart, finish: windowFinish, days },
    cumulative: { since, chunks, finish: windowFinish },
  };
}

/** 站点目录 → Adsterra 域名（`witchspirewiki` → `witchspirewiki.vercel.app`）。 */
export function siteDirToHost(dir) {
  return `${String(dir).trim().toLowerCase()}.vercel.app`;
}

/** 汇总一个 Map 的总量。 */
export function sumStats(map) {
  const total = { impressions: 0, clicks: 0, revenue: 0 };
  for (const v of map.values()) {
    total.impressions += v.impressions;
    total.clicks += v.clicks;
    total.revenue += v.revenue;
  }
  return total;
}
