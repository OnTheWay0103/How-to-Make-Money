#!/usr/bin/env node
/**
 * daily-scan.mjs — 每日滑动窗口扫描（2026-11-11 起，替代「候选池状态机 + 复采」）
 *
 * ── 为什么有这个脚本（2026-11-10 实测）──────────────────────────────────────
 * 1. Steam `Released_DESC` 最新 100 个发售游戏里，**只有 2~4 个有任何评测** ——
 *    我们过去 86% 的采词量花在这个窗口，而该窗口 D+0~3 的有效词中位数只有 7、
 *    过 ≥20 门的比例 29%；D+4~7 是 62 / 90%，D+8~30 是 39 / 77%。
 *    结论：不是没有游戏，是**采词时点全落在 Google Suggest 还没积累出词的那几天**。
 * 2. 旧流程用「复采日期 + 候选池五状态」补救，但 193 条 `放弃` 行里只有 2 条带
 *    机器可读的复采日，18 条把复采意图写在散文里 —— 脚本一条都看不见（同 #169 失效类）。
 * 3. 滑动窗口在物理上等价于复采：窗口每天在，同一个游戏自然被重扫，30 天后滚出。
 *    不需要任何「这条判死了以后怎么办」的状态记录。
 *
 * ── 一道命令串起四步 ─────────────────────────────────────────────────────────
 *   ① 拉窗口    Steam 最近 N 天发售（默认 30）+ EA 在营前 200
 *   ② 预筛受众  只留有评测的（默认 ≥10 条）—— 单页 100 个游戏自带评测数，1 次请求/100 个
 *   ③ 采词+闸门 对预筛后的前 M 个跑 harvest-keywords.mjs，按「独立词 ≥20 且 攻略型词数 ≥15」判
 *   ④ 竞争探测  `{slug}.wiki` / `{slug}.wiki.gg` / `{slug}wiki.com`，P ≥ 3 跳过
 *        ⚠️ 探测只看得见「以游戏名做域名」的站，看不见 Fextralife / Game8 / Fandom 这类品牌
 *        聚合站的游戏页（2026-11-10 Phantom Blade Zero：探测 P=0.5，实际 Fextralife + Game8
 *        两家厚站 → P≈2.5）。所以探测结果只是**下界**，主 Agent MUST 再跑一条
 *        WebSearch `{Game} wiki` 取 SERP 值，按 `P = max(P_探测, P_SERP)` 判。
 *   ⑤ 产能闸    按标准排序取前 5（--top），多出来的明天还在窗口里，不丢
 *
 * ── 口径与诚实边界 ───────────────────────────────────────────────────────────
 * - 「有效词」此处取报告头的**独立词数**（= 有效词条数 − 近重复变体），它是「可归因数」的
 *   机器上界，比可归因数严：独立词数 < 20 ⇒ 可归因数必然 < 20。MUST NOT 用「有效词条数」
 *   当判定线（含重复与撞名，虚高约 20%，见 docs/STRATEGY-挖词与词库.md 4.1）。
 * - 域名探测只看 sitemap 的 `<loc>` 条数：≥20 = 厚站（计 T），<20 或取不到 sitemap = 薄站（计 t）。
 *   403 / 000 记 `不可读`，不计分但写进输出 —— MUST NOT 把「读不到」当「没有」。
 * - 取不到的数据一律写 `不可判定`，MUST NOT 用估算值补齐。
 *
 * ── 用法 ────────────────────────────────────────────────────────────────────
 *   node scripts/daily-scan.mjs                       # ①② 两步，打印候选表
 *   node scripts/daily-scan.mjs --harvest --probe     # 跑满 ①~④，给出可建清单
 *   node scripts/daily-scan.mjs --days 14 --top 3
 *   node scripts/daily-scan.mjs --ea                  # 额外扫 EA 在营大池（按评测排序前 100）
 *   node scripts/daily-scan.mjs --json                # 供定时任务消费
 *   node scripts/daily-scan.mjs --write               # 写 .agent/daily-scan-YYYY-MM-DD.{json,md}
 *
 * 退出码：0 正常（含 0 候选）；1 主源拉取失败；2 用法错误。
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const val = (f, d) => {
  const i = argv.indexOf(f);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d;
};

const DAYS = Math.max(1, Number(val('--days', '30')) || 30);
const MIN_REVIEWS = Math.max(0, Number(val('--min-reviews', '10')) || 10);
const TOP = Math.max(1, Number(val('--top', '5')) || 5);
const MAX_HARVEST = Math.max(0, Number(val('--max-harvest', '12')) || 12);
const MAX_PAGES = Math.max(1, Number(val('--max-pages', '40')) || 40);
const DO_HARVEST = has('--harvest');
const DO_PROBE = has('--probe');
const DO_EA = has('--ea');
const WRITE = has('--write');
const JSON_OUT = has('--json');
const MIN_WORDS = Math.max(1, Number(val('--min-words', '20')) || 20);
const MIN_GUIDE_WORDS = Math.max(1, Number(val('--min-guide-words', '15')) || 15);
const P_LIMIT = Number(val('--p-limit', '3')) || 3;

const STORE = 'store.steampowered.com';
const pad2 = (n) => String(n).padStart(2, '0');
const NOW = new Date();
const TODAY = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
const TODAY_ISO = `${NOW.getFullYear()}-${pad2(NOW.getMonth() + 1)}-${pad2(NOW.getDate())}`;
const cutISO = new Date(TODAY.getTime() - DAYS * 864e5).toISOString().slice(0, 10);

const log = (s = '') => console.log(s);
// 同步睡眠（脚本全同步流程，没有 async 上下文）
const sleepSync = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/* ─── 网络（DNS 投毒：每次现取 IP 再 --resolve，写死必失效）─────────────── */

function resolveIps(host) {
  const out = new Set();
  for (const dns of ['1.1.1.1', '8.8.8.8']) {
    try {
      const r = execFileSync('dig', [`@${dns}`, '+short', '+time=3', '+tries=1', host], {
        encoding: 'utf8',
        timeout: 8000,
      });
      r.split('\n')
        .map((x) => x.trim())
        .filter((x) => /^\d+\.\d+\.\d+\.\d+$/.test(x))
        .forEach((x) => out.add(x));
    } catch {
      /* 换下一个 DNS */
    }
  }
  return [...out];
}

function curl(url, { ip = null, host = null, timeout = 45 } = {}) {
  const args = ['-sS', '--http1.1', '--max-time', String(timeout), '-w', '\n%{http_code}'];
  if (ip && host) args.push('--resolve', `${host}:443:${ip}`);
  args.push('-A', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', '-H', 'Accept-Language: en-US,en;q=0.9', url);
  try {
    const raw = execFileSync('curl', args, { encoding: 'utf8', maxBuffer: 32 << 20, timeout: (timeout + 10) * 1000 });
    const cut = raw.lastIndexOf('\n');
    return { status: Number(raw.slice(cut + 1).trim()), body: raw.slice(0, cut) };
  } catch (e) {
    return { status: 0, body: '', error: String(e.message || e).split('\n')[0] };
  }
}

// 2026-11-11 实测：store.steampowered.com 解析出多个边缘 IP，其中一部分不可达
// （单次只取最后一个 IP 时，整轮会静默超时，被误报成「今天没有候选」）。
// 所以缓存可用 IP，失败就换下一个，全部失败才报不可判定。
let STEAM_IPS = resolveIps(STORE);
let STEAM_IP = STEAM_IPS[0] || null;

function searchPage(start, extra) {
  const url =
    `https://${STORE}/search/results/?query&start=${start}&count=100${extra}` +
    `&infinite=1&json=1&cc=us&l=english`;
  const tryIps = [STEAM_IP, ...STEAM_IPS.filter((x) => x !== STEAM_IP)].filter(Boolean);
  let lastStatus = 0;
  for (const ip of tryIps.slice(0, 4)) {
    const r = curl(url, { ip, host: STORE, timeout: 45 });
    lastStatus = r.status;
    if (r.status === 200) {
      STEAM_IP = ip;
      try {
        const j = JSON.parse(r.body);
        return { ok: true, status: 200, html: j.results_html || '', total: Number(j.total_count) || 0 };
      } catch {
        return { ok: false, status: 200, rows: [], total: 0, parseError: true };
      }
    }
    if (r.status !== 0) break; // 非超时错误（如 429）不必换 IP 重试
  }
  return { ok: false, status: lastStatus, rows: [], total: 0 };
}

/* ─── 解析 Steam 搜索结果行 ─────────────────────────────────────────────── */

const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

function parseReleased(s) {
  const t = String(s || '').trim();
  const m = t.match(/^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/);
  if (m && MONTHS[m[1]] != null) return new Date(Date.UTC(Number(m[3]), MONTHS[m[1]], Number(m[2])));
  return null;
}

function parseRows(html, source) {
  const out = [];
  const chunks = html.split('<a href="https://store.steampowered.com/app/').slice(1);
  for (const c of chunks) {
    const appid = (c.match(/^\d+/) || [])[0];
    const name = (c.match(/<span class="title">([^<]+)<\/span>/) || [])[1];
    if (!appid || !name) continue;
    const relRaw = (c.match(/search_released responsive_secondrow">\s*([^<]*?)\s*<\/div>/) || [])[1] || '';
    const released = parseReleased(relRaw.replace(/&nbsp;/g, ' '));
    const revMatch = c.match(/of the ([\d,]+) user reviews/);
    const reviews = revMatch ? Number(revMatch[1].replace(/,/g, '')) : 0;
    const scoreLabel = (c.match(/search_review_summary[^"]*"[^>]*data-tooltip-html="([^&"]+)/) || [])[1] || '';
    const tagids = (c.match(/data-ds-tagids="\[([^\]]*)\]"/) || [])[1] || '';
    out.push({
      appid: Number(appid),
      name: decodeEntities(name),
      releasedRaw: relRaw,
      releaseDate: released ? released.toISOString().slice(0, 10) : null,
      reviews,
      scoreLabel,
      tags: tagids ? tagids.split(',').map(Number) : [],
      source,
    });
  }
  return out;
}

function decodeEntities(s) {
  return String(s)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

/* ─── 站点 slug / 已建站判定 ────────────────────────────────────────────── */

const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '');

let DEPLOY_SITES = [];
try {
  DEPLOY_SITES = fs
    .readFileSync(path.join(ROOT, '.agent/deploy-log.jsonl'), 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((l) => {
      try {
        return String(JSON.parse(l).site || '');
      } catch {
        return '';
      }
    })
    .filter(Boolean);
} catch {
  DEPLOY_SITES = [];
}

const builtSlugs = new Set(
  fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /wiki$/.test(d.name))
    .map((d) => d.name.replace(/wiki$/, '')),
);
for (const s of DEPLOY_SITES) builtSlugs.add(String(s).replace(/wiki$/, ''));

/* 站目录名不一定等于 slug（Silica 的目录是 silicagamewiki），只按 `${slug}wiki` 判会漏。
   2026-11-11 实测：Silica 已建（silicagamewiki，11-04）却仍被排进可建队列。
   所以再用看板注册表的站名做前缀匹配（sites.ts 的 name，归一化后）。 */
const builtNames = (() => {
  try {
    const src = fs.readFileSync(path.join(ROOT, 'dashboard/lib/sites.ts'), 'utf8');
    return [...src.matchAll(/name:\s*'([^']+)'/g)].map((m) => slugify(m[1]));
  } catch {
    return [];
  }
})();

const isBuilt = (slug) => {
  if (builtSlugs.has(slug)) return true;
  if (fs.existsSync(path.join(ROOT, `${slug}wiki`))) return true;
  const n = slugify(slug);
  return n.length >= 4 && builtNames.some((b) => b.startsWith(n));
};

/* ─── ① 拉窗口 ──────────────────────────────────────────────────────────── */

log(`▶ 窗口：最近 ${DAYS} 天发售（≥ ${cutISO}）${DO_EA ? ' + EA 池前 100' : ''} ｜ 评测 ≥ ${MIN_REVIEWS}`);

const seen = new Map();
let fetched = 0;
let earlyStop = false;
let totalGames = 0;

for (let page = 0; page < MAX_PAGES; page++) {
  const start = page * 100;
  let r = searchPage(start, '&sort_by=Released_DESC&category1=998');
  // 429 退避：2026-11-11 实测连翻 30 页会被 Steam 限流，之后连第一页都 429，
  // 表现为「接口不可用」——退避 8s 重试一次，仍不行才按不可判定处理。
  if (!r.ok && r.status === 429 && page > 0) {
    sleepSync(8000);
    r = searchPage(start, '&sort_by=Released_DESC&category1=998');
  }
  if (!r.ok) {
    if (page === 0) {
      log(`✗ Steam 搜索接口不可用（HTTP ${r.status}${r.parseError ? ' 解析失败' : ''}），MUST 报「不可判定」，MUST NOT 当 0 候选。`);
      process.exit(1);
    }
    log(`⚠️ 第 ${page + 1} 页拉取失败（HTTP ${r.status}），以已取 ${seen.size} 个为准。`);
    break;
  }
  totalGames = r.total;
  const rows = parseRows(r.html, 'released');
  fetched += rows.length;
  for (const row of rows) if (!seen.has(row.appid)) seen.set(row.appid, row);
  const oldest = rows.map((x) => x.releaseDate).filter(Boolean).sort()[0];
  if (!rows.length) break;
  if (oldest && oldest < cutISO) {
    earlyStop = true;
    break;
  }
  if (rows.length < 100) break;
  sleepSync(350); // 翻页间隔，防 429
}

// EA 池默认不扫：2026-11-10 实测 `filter=popularnewreleases` 被服务端忽略，返回的是全时期
// 最热（Rust / PUBG 这种 2013 年的游戏），对「最近机会」没有信息量。EA 游戏转 1.0 时本来
// 就会出现在 Released_DESC 窗口里，且那时已积累评测数 → 天然被预筛捞到。
// `--ea` 时改为按评测数取 EA 池前 100，作为「有受众但可能还没人做站」的机会补充。
if (DO_EA) {
  const r = searchPage(0, '&tags=493&sort_by=Reviews_DESC&category1=998');
  if (!r.ok) log(`⚠️ EA 源拉取失败（HTTP ${r.status}），本段不完整。`);
  else {
    let added = 0;
    for (const row of parseRows(r.html, 'ea'))
      if (!seen.has(row.appid)) {
        seen.set(row.appid, row);
        added++;
      }
    log(`  EA 池补充 ${added} 个（按评测排序前 100）`);
  }
}

log(`  抓到 ${seen.size} 个（Released_DESC ${fetched} 行 / 库内 ${totalGames}；${earlyStop ? '已翻到窗口边界' : '到达页数上限'}）`);

/* ─── ② 预筛 ───────────────────────────────────────────────────────────── */

const all = [...seen.values()];
const upcoming = [];
const tooFewReviews = [];
const candidates = [];

for (const row of all) {
  row.slug = slugify(row.name);
  if (!row.slug) continue;
  if (isBuilt(row.slug)) {
    row.skip = '已建站';
    continue;
  }
  if (!row.releaseDate) {
    upcoming.push(row);
    continue;
  }
  const ageDays = Math.floor((TODAY - new Date(row.releaseDate + 'T00:00:00Z')) / 864e5);
  row.ageDays = ageDays;
  if (ageDays < 0) {
    upcoming.push(row);
    continue;
  }
  if (row.source === 'released' && row.releaseDate < cutISO) continue;
  if (row.reviews < MIN_REVIEWS) {
    row.skip = `评测 ${row.reviews} < ${MIN_REVIEWS}`;
    tooFewReviews.push(row);
    continue;
  }
  candidates.push(row);
}

log(`  预筛后：${candidates.length} 个有受众 ｜ 评测不足 ${tooFewReviews.length} ｜ 未发售 ${upcoming.length}`);

/* 采词队列排序：受众强度 → 窗口内更靠前（D+4 以后出词率显著更高）→ 名称 */
const harvestQueue = candidates
  .slice()
  .sort((a, b) => b.reviews - a.reviews || b.ageDays - a.ageDays || a.name.localeCompare(b.name))
  .slice(0, MAX_HARVEST);

/* ─── ③ 采词 + 闸门 1 ──────────────────────────────────────────────────── */

const GUIDE_CATS = /^(Codes|Tier List|Best\/Ranking|Boss\/Characters|Build\/Class|Weapons\/Gear|How-to|Guide\/Beginner|Co-op\/Multiplayer)/;
const INFO_CATS = /^(Info|Other)/;

function parseReport(slug) {
  const file = path.join(ROOT, 'keyword-results', `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, 'utf8');
  const head = text.split('\n').find((l) => l.includes('有效词条数')) || '';
  const valid = Number((head.match(/有效词条数:\s*(\d+)/) || [])[1] || NaN);
  const independent = Number((head.match(/独立词数:\s*(\d+)/) || [])[1] || NaN);
  const collectedAt = (head.match(/采集日期:\s*(\d{4}-\d{2}-\d{2})/) || [])[1] || null;
  const cats = {};
  for (const m of text.matchAll(/^### (.+?)（(\d+)）$/gm)) cats[m[1]] = Number(m[2]);
  let guide = 0;
  let info = 0;
  for (const [k, v] of Object.entries(cats)) {
    if (GUIDE_CATS.test(k)) guide += v;
    else if (INFO_CATS.test(k)) info += v;
  }
  const total = Object.values(cats).reduce((a, b) => a + b, 0) || 0;
  return { file, valid, independent, collectedAt, cats, guide, info, total };
}

function harvest(row) {
  const genre = row.tags.includes(122) ? 'rpg' : row.tags.includes(21) ? 'survival' : row.tags.includes(599) ? 'sim' : 'default';
  try {
    execFileSync(
      process.execPath,
      [path.join(ROOT, 'scripts/harvest-keywords.mjs'), '--game', row.name, '--slug', row.slug, '--genre', genre, '--write'],
      { encoding: 'utf8', stdio: 'pipe', timeout: 300000 },
    );
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e.message || e).split('\n')[0] };
  }
}

const gate1 = [];
const harvested = []; // 所有拿到报告的候选（含没过闸的），供「差一点」出证据
if (DO_HARVEST) {
  log(`\n▶ 采词队列 ${harvestQueue.length} 个（上限 --max-harvest ${MAX_HARVEST}）`);
  for (const row of harvestQueue) {
    const existing = parseReport(row.slug);
    const fresh = existing && existing.collectedAt === TODAY_ISO;
    if (!fresh) {
      if (existing) log(`  · ${row.name}：已有 ${existing.collectedAt || '历史'} 报告，今天重采（窗口滚动 = 天然复采）`);
      const r = harvest(row);
      if (!r.ok) {
        log(`  ✗ ${row.name} 采词失败：${r.error}`);
        row.harvestError = r.error;
        harvested.push(row);
        continue;
      }
    }
    const rep = parseReport(row.slug);
    if (!rep) {
      log(`  ✗ ${row.name} 采词后找不到报告`);
      harvested.push(row);
      continue;
    }
    row.report = rep;
    row.words = rep.independent;
    row.guideWords = rep.guide;
    row.guideShare = rep.total ? Math.round((rep.guide / rep.total) * 1000) / 10 : 0;
    const passWords = rep.independent >= MIN_WORDS;
    const passGuide = rep.guide >= MIN_GUIDE_WORDS;
    row.gate1 = row.harvestError
      ? `不可判定（采词失败：${row.harvestError}）`
      : passWords && passGuide
        ? 'PASS'
        : !passWords
          ? `词不足 ${rep.independent}<${MIN_WORDS}`
          : `攻略型词 ${rep.guide}<${MIN_GUIDE_WORDS}`;
    log(`  ${row.gate1 === 'PASS' ? '✓' : '✗'} ${row.name}：独立词 ${rep.independent}｜攻略型 ${rep.guide}（${row.guideShare}%）｜${row.gate1}`);
    harvested.push(row);
    if (row.gate1 === 'PASS') gate1.push(row);
  }
} else {
  log('\n（未加 --harvest：只做 ①②，不采词）');
}

/* ─── ④ 竞争探测（域名实测）────────────────────────────────────────────── */

const PROBE_DOMAINS = (slug) => [`${slug}.wiki`, `${slug}.wiki.gg`, `${slug}wiki.com`];

const SITEMAP_PATHS = ['/sitemap.xml', '/sitemap-index.xml', '/sitemap_index.xml', '/sitemap-0.xml', '/sitemap-pages.xml'];
const countLocs = (b) => (b.match(/<loc>/g) || []).length;

/* 2026-11-11 实测：zedzone.wiki 用 Astro 默认的 /sitemap-index.xml → /sitemap-0.xml（50 条 URL），
   只试 /sitemap.xml 得 404 就把一个厚站记成了「薄/无站」。所以按常见路径依次试，并展开 sitemap 索引。 */
function probeSitemap(domain) {
  for (const p of SITEMAP_PATHS) {
    const r = curl(`https://${domain}${p}`, { timeout: 15 });
    if (r.status !== 200) continue;
    if (/<sitemapindex[\s>]/i.test(r.body)) {
      const kids = [...r.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).slice(0, 8);
      let total = 0;
      for (const k of kids) {
        const c = curl(k, { timeout: 15 });
        if (c.status === 200) total += countLocs(c.body);
      }
      if (total) return total;
      continue;
    }
    const n = countLocs(r.body);
    if (n) return n;
  }
  return 0;
}

function probeDomain(domain) {
  const r = curl(`https://${domain}/`, { timeout: 20 });
  if (r.status === 0) return { domain, status: '000', verdict: '不可读' };
  if (r.status === 403 || r.status === 401) return { domain, status: String(r.status), verdict: '不可读' };
  if (r.status !== 200) return { domain, status: String(r.status), verdict: '无站' };
  const urls = probeSitemap(domain);
  return { domain, status: '200', urls, verdict: urls >= 20 ? '厚' : '薄' };
}

function probe(row) {
  const results = PROBE_DOMAINS(row.slug).map(probeDomain);
  const T = results.filter((r) => r.verdict === '厚').length;
  const t = results.filter((r) => r.verdict === '薄').length;
  row.probe = results;
  row.P = Number((T + 0.5 * t).toFixed(2));
  row.gate2 = row.P >= P_LIMIT ? `P=${row.P} ≥ ${P_LIMIT}` : 'PASS';
}

const pool = DO_HARVEST ? gate1 : candidates.slice().sort((a, b) => b.reviews - a.reviews || b.ageDays - a.ageDays);
if (DO_PROBE) {
  log(`\n▶ 竞争探测 ${pool.length} 个（${PROBE_DOMAINS('{slug}').join(' / ')}）`);
  for (const row of pool) {
    probe(row);
    const hit = row.probe.filter((p) => p.verdict === '厚' || p.verdict === '薄').map((p) => `${p.domain}:${p.urls || 0}`).join(' ') || '无站';
    log(`  ${row.gate2 === 'PASS' ? '✓' : '✗'} ${row.name}：P=${row.P}｜${hit}`);
  }
} else if (DO_HARVEST) {
  log('\n（未加 --probe：跳过竞争探测，P 记 不可判定）');
}

/* ─── ⑤ 产能闸：排序取前 N ─────────────────────────────────────────────── */

const rank = (a, b) => {
  const aw = a.words ?? -1;
  const bw = b.words ?? -1;
  if (bw !== aw) return bw - aw;
  const ag = a.guideShare ?? -1;
  const bg = b.guideShare ?? -1;
  if (bg !== ag) return bg - ag;
  if (b.reviews !== a.reviews) return b.reviews - a.reviews;
  const ap = a.P ?? 99;
  const bp = b.P ?? 99;
  if (ap !== bp) return ap - bp;
  return (a.ageDays ?? 999) - (b.ageDays ?? 999);
};

const buildable = pool.filter((r) => (!r.gate1 || r.gate1 === 'PASS') && (!r.gate2 || r.gate2 === 'PASS')).sort(rank);
const queue = buildable.slice(0, TOP);
const nearMissPool = DO_HARVEST ? harvested : pool;

/* ─── 输出 ─────────────────────────────────────────────────────────────── */

const payload = {
  scannedAt: new Date().toISOString(),
  window: { days: DAYS, since: cutISO },
  filters: { minReviews: MIN_REVIEWS, minWords: MIN_WORDS, minGuideWords: MIN_GUIDE_WORDS, pLimit: P_LIMIT },
  counts: {
    fetched: seen.size,
    candidates: candidates.length,
    tooFewReviews: tooFewReviews.length,
    upcoming: upcoming.length,
    harvested: DO_HARVEST ? harvestQueue.length : 0,
    gate1Pass: DO_HARVEST ? gate1.length : null,
    buildable: DO_PROBE ? buildable.length : null,
  },
  buildQueue: queue.map((r) => ({
    name: r.name,
    appid: r.appid,
    slug: r.slug,
    releaseDate: r.releaseDate,
    ageDays: r.ageDays,
    reviews: r.reviews,
    words: r.words ?? null,
    guideWords: r.guideWords ?? null,
    guideShare: r.guideShare ?? null,
    P: r.P ?? null,
    probe: r.probe || null,
    source: r.source,
  })),
  nearMiss: nearMissPool
    .filter((r) => !queue.includes(r))
    .sort(rank)
    .slice(0, 10)
    .map((r) => ({
      name: r.name,
      slug: r.slug,
      reviews: r.reviews,
      words: r.words ?? null,
      guideWords: r.guideWords ?? null,
      guideShare: r.guideShare ?? null,
      P: r.P ?? null,
      why: r.gate1 && r.gate1 !== 'PASS'
        ? r.gate1
        : r.gate2 && r.gate2 !== 'PASS'
          ? r.gate2
          : DO_HARVEST
            ? '排序靠后（三闸已过）'
            : '未采词（仅预览）',
    })),
};

if (JSON_OUT) {
  console.log(JSON.stringify(payload, null, 2));
} else {
  log(`\n── ${DO_HARVEST ? '建站队列（产能闸：每天最多 ' + TOP + ' 个）' : '仅预览：按评测数排序，未过闸门'} ──`);
  if (!queue.length) {
    log(DO_HARVEST ? '  今日 0 个合格（不是漏做，是三闸全过的没有）' : '  未跑采词（加 --harvest --probe 才出可建清单）');
  } else {
    log('  # | 游戏 | 发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P');
    queue.forEach((r, i) =>
      log(
        `  ${i + 1} | ${r.name} | D+${r.ageDays} | ${r.reviews} | ${r.words ?? '—'} | ${r.guideWords ?? '—'} | ${r.guideShare ?? '—'}% | ${r.P ?? '—'}`,
      ),
    );
  }
  if (payload.nearMiss.length) {
    log('\n── 差一点（进不了今天队列，明天窗口还在会重扫）──');
    payload.nearMiss.slice(0, 5).forEach((r) =>
      log(`  · ${r.name}（评测 ${r.reviews}，词 ${r.words ?? '—'}，${r.why}）`),
    );
  }
}

if (WRITE) {
  const base = path.join(ROOT, '.agent', `daily-scan-${TODAY_ISO}`);
  fs.writeFileSync(`${base}.json`, JSON.stringify(payload, null, 2));
  const md = [
    `# 每日扫描 ${TODAY_ISO}`,
    '',
    `> 窗口：最近 ${DAYS} 天（≥ ${cutISO}）${DO_EA ? ' + EA 在营' : ''}｜预筛：评测 ≥ ${MIN_REVIEWS}｜闸门：独立词 ≥ ${MIN_WORDS} 且 攻略型词 ≥ ${MIN_GUIDE_WORDS}｜P < ${P_LIMIT}（探测值是下界，SERP 品牌站另算）｜产能闸 ${TOP}`,
    '',
    '## 计数',
    '',
    `| 抓到 | 有受众 | 评测不足 | 未发售 | 已采词 | 过闸1 | 可建 |`,
    `|---:|---:|---:|---:|---:|---:|---:|`,
    `| ${payload.counts.fetched} | ${payload.counts.candidates} | ${payload.counts.tooFewReviews} | ${payload.counts.upcoming} | ${payload.counts.harvested} | ${payload.counts.gate1Pass ?? '—'} | ${payload.counts.buildable ?? '—'} |`,
    '',
    '## 建站队列',
    '',
  ];
  if (!queue.length) md.push('今日 0 个合格。');
  else {
    md.push('| # | 游戏 | appid | 发售 | D+ | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |', '|--:|---|---:|---|--:|--:|--:|--:|--:|--:|');
    queue.forEach((r, i) => md.push(`| ${i + 1} | ${r.name} | ${r.appid} | ${r.releaseDate} | ${r.ageDays} | ${r.reviews} | ${r.words ?? '—'} | ${r.guideWords ?? '—'} | ${r.guideShare ?? '—'}% | ${r.P ?? '—'} |`));
  }
  md.push('', '## 差一点', '');
  if (!payload.nearMiss.length) md.push('无。');
  else payload.nearMiss.forEach((r) => md.push(`- ${r.name}（评测 ${r.reviews}，独立词 ${r.words ?? '—'}，攻略型词 ${r.guideWords ?? '—'}，P=${r.P ?? '—'}，${r.why}）`));
  if (queue.length) {
    md.push(
      '',
      '## 待主 Agent 复核（脚本做不了的部分）',
      '',
      '**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**',
      '对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，',
      '按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。',
      '',
      '**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。',
    );
  }
  fs.writeFileSync(`${base}.md`, md.join('\n'));
  log(`\n已写入 .agent/daily-scan-${TODAY_ISO}.json / .md`);
}

process.exit(0);
