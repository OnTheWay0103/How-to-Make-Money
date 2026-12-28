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
 * ── 一道命令串起四步（2026-11-11 起改为三池并行）────────────────────────────
 *   ① 拉三池    A 前瞻 `filter=comingsoon` T+0~T+21（2026-11-20 由 7 改 0）｜B EA `tags=493` 进入 EA 30~180 天且**当前
 *               仍在 EA**（exited 已转正的不算）｜C 发售 `Released_DESC` 最近 30 天
 *   ② 预筛+类型闸 分池窗口/评测门槛 → B 池批量判 EA 状态排掉已转正的 → 取短名单（同品类最多 2 个）→ store
 *               `appdetails` 判 genres（排 meme/派对/软件）→ A 池另判截图数
 *   ②b 采词前预探测 短名单全部先探域名，P ≥ 3 的不进采词队列（2026-11-17 加，省采词预算）
 *   ③ 采词+闸门 A 池独立词 ≥12 且攻略型 ≥8（发售前 Suggest 未饱和）；B/C 池 ≥20 / ≥15
 *               配额 A 2 / B 6 / C 6，总量 20，余量按 B→C→A 补位（2026-11-17 由 A8 改）
 *               **轮转（2026-11-26 加）**：ROTATE_DAYS（默认 5）天内采过的候选不占名额，
 *               从没采过 / 报告过期的排前 —— 否则队列会连续多日逐字相同（11-20~26 实测）
 *   ③b 历史顺延  当前窗口内、报告通过闸 1（≤ HISTORICAL_MAX_AGE 天）、未被闸门 2/3 排除的候选
 *               并进建站池 —— 否则「当天没挤进短名单」的候选永远不再出现（Noble Fates 案例）
 *   ④ 竞争探测  `{slug}.wiki` / `{slug}.wiki.gg` / `{slug}wiki.com`，P ≥ 3 跳过
 *        ⚠️ 探测只看得见「以游戏名做域名」的站，看不见 Fextralife / Game8 / Fandom 这类品牌
 *        聚合站的游戏页（2026-11-10 Phantom Blade Zero：探测 P=0.5，实际 Fextralife + Game8
 *        两家厚站 → P≈2.5）。所以探测结果只是**下界**，主 Agent MUST 再跑一条
 *        WebSearch `{Game} wiki` 取 SERP 值，按 `P = max(P_探测, P_SERP)` 判。
 *   ⑤ 产能闸    按标准排序取前 5（--top），多出来的明天还在窗口里，不丢
 *   ⑤b 生命周期  队列每个候选判「长期候选 / 周期候选」（2026-12-01 加，规则见
 *                docs/STRATEGY-生命周期与止损.md §4.2；只数可核实字段，核不到记未核不计票；
 *                --no-lifecycle 关闭）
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
 *   node scripts/daily-scan.mjs                       # ①② 两步，打印三池候选
 *   node scripts/daily-scan.mjs --harvest --probe     # 跑满 ①~④，给出可建清单
 *   node scripts/daily-scan.mjs --no-pre              # 关掉 A 前瞻池（--no-ea / --no-released 同理）
 *   node scripts/daily-scan.mjs --days 45 --top 3     # C 池窗口（默认 30）/ 产能闸
 *   node scripts/daily-scan.mjs --max-pages 120       # 每池翻页上限（默认 80；C 池 30 天约需 71 页）
 *   node scripts/daily-scan.mjs --deadline-min 60     # 整轮时间预算（默认 40 分钟，store 断线时一直重试）
 *   node scripts/daily-scan.mjs --pre-min 7 --pre-max 21 --max-a 8 --max-b 6 --max-c 6
 *   node scripts/daily-scan.mjs --json                # 供定时任务消费
 *   node scripts/daily-scan.mjs --force-harvest       # 忽略「今天已采过」，全部重采（品类/种子表改完用）
 *   node scripts/daily-scan.mjs --write               # 写 logs/daily-scan-YYYY-MM-DD.{json,md}
 *   node scripts/daily-scan.mjs --no-lifecycle        # 不算生命周期信号（省每个候选 1 次 News 请求）
 *   node scripts/daily-scan.mjs --dump-rows [路径]    # 每行一个 JSONL：它停在哪一步（默认
 *                                                     # logs/daily-scan-YYYY-MM-DD.rows.jsonl）
 *
 * 退出码：0 正常（含 0 候选）；1 主源拉取失败；2 用法错误。
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { loadVerdicts, loadGate3Rejects, TTL_DAYS as SERP_TTL_DAYS } from './serp-verdict.mjs';
import { domainAgeDays } from './lib/whois-age.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const val = (f, d) => {
  const i = argv.indexOf(f);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d;
};

/* 三池参数（2026-11-11 起）。默认三池全开，用 --no-pre / --no-ea / --no-released 单独关。 */
/* C 发售池：最近 N 天发售。2026-11-13 由 14 改 30 —— 模拟（others/B池模拟-2026-11-13.md）
   实测 0~14 天里 280/351 个 EA 新游当时评测 <10 被判丢弃，而 D+15~30 有 58 个已过 10 条的
   游戏两个池都看不见（C 池 14 天就关门、B 池要 30 天且 ≥300 评测）。窗口拉到 30 天 = 同一
   游戏被重扫 30 次，慢热的在第 20 天过线也抓得到。 */
const C_DAYS = Math.max(1, Number(val('--days', '30')) || 30);
const MIN_REVIEWS = Math.max(0, Number(val('--min-reviews', '10')) || 10); // C 池评测下限
const EA_MIN_AGE = Math.max(0, Number(val('--ea-min-age', '30')) || 30); // B 池：进入 EA 已 N 天
const EA_MAX_AGE = Math.max(EA_MIN_AGE + 1, Number(val('--ea-max-age', '180')) || 180);
const EA_MIN_REVIEWS = Math.max(0, Number(val('--ea-min-reviews', '300')) || 300);
const PRE_MIN = Math.max(0, Number(val('--pre-min', '0')) || 0); // A 池：距发售 0~21 天（2026-11-20 由 7 改 0）
const PRE_MAX = Math.max(PRE_MIN + 1, Number(val('--pre-max', '21')) || 21);
const POOL_A = !has('--no-pre');
const POOL_B = !has('--no-ea');
const POOL_C = !has('--no-released');
const TOP = Math.max(1, Number(val('--top', '5')) || 5);
/* 采词配额（2026-11-17：A 由 8 改 2）。A 池是唯一「采词前就知道必然没词」的池 ——
   未发售游戏在 Google Suggest 里还没有 codes / tier list / boss 这些后缀，闸 1 的
   「独立词 ≥12」在发售前结构上无法满足。当天实测：A 池 8 个名额全部产出 ≤42 词（6 个是 0~1 词），
   而省下的 6 个名额按 B→C 补位（见下方补位顺序）。A 池重启条件是「有前作/系列词库或 demo 已上线」。 */
const quota = (flag, def) => {
  const v = val(flag, String(def));
  const n = Number(v);
  return v === null || v === '' || !Number.isFinite(n) ? def : Math.max(0, n);
};
const MAX_A = quota('--max-a', 2);
const MAX_B = quota('--max-b', 6);
const MAX_C = quota('--max-c', 6);
/* 总采词预算固定 20，不随 A/B/C 配额之和变 —— 2026-11-17 A 从 8 降到 2 后，
   总量必须是 20（省下的 6 个按补位顺序给 B/C），否则等于把预算一起砍掉。 */
const MAX_HARVEST = quota('--max-harvest', 20);
/* 采词轮转（2026-11-26 加）：同一候选 ROTATE_DAYS 天内不重复采词。
   失效模式（2026-11-20~26 实测）：短名单按评测数/速度排序，队列连续 7 天逐字相同 ——
   ROB RUN / One Way Tickets / Camelot Unchained 这些「评测多、攻略词少」的大作每天占满 20 个
   名额，C 池 1,485 个候选只采 6 个、B 池 38 个里 29 个已测过却仍天天重测。
   轮转后：从没采过的排最前（tier 0），报告过期的（≥ ROTATE_DAYS）其次（tier 1），
   最近测过的排最后且不占名额（tier 2）—— 20 个名额每天推进到更深的候选。
   MUST NOT 把 ROTATE_DAYS 设成 0 当默认：0 = 全部重采，就是原来的冻结行为。 */
const rotRaw = Number(val('--rotate-days', '5'));
const ROTATE_DAYS = Number.isFinite(rotRaw) ? Math.max(0, rotRaw) : 5;
/* 历史已过闸候选顺延（2026-11-26 加）：建站队列原来只取「当天采词的 20 个」（pool = gate1），
   于是历史上过了闸 1、但当天没挤进短名单的候选永远不再出现。实测 Noble Fates（74/29，P=0）、
   Loftia（182/15，P=0）、Find The Needle（117/43）三份报告仍在本轮 C 窗口内、无 gate2/3 排除记录，
   却一次也没被建。现在把「窗口内 + 报告通过闸 1 + 报告不超过 HISTORICAL_MAX_AGE 天 +
   未被闸门 2/3 排除」的候选并进 pool，一起过闸门 2 排产能闸。
   CAP 是为了给 store appdetails 和域名探测留预算；排序取攻略型词最多的一批。 */
const HISTORICAL_CAP = quota('--historical-cap', 30);
const HISTORICAL_MAX_AGE = quota('--historical-max-age', 14);
/* 2026-11-13 由 40 改 80：C 池窗口拉到 30 天后，40 页只翻到 D+17（实测 4000 行 = 2026-10-27~
   11-13，约 235 条/天），10-14~10-26 那 13 天的游戏直接被页数上限截掉、窗口等于没加宽。
   30 天 ≈ 7050 行 ≈ 71 页，留余量取 80。B 池 19 页就到窗口边界、A 池到 T+21 即停，不受影响。 */
const MAX_PAGES = Math.max(1, Number(val('--max-pages', '80')) || 80);
/* 整轮时间预算：store 会成片断线（见 fetchPage 注释），失败要一直重试到好窗口出现，
   但总得有个上限 —— 到点就以「不可判定」收尾，MUST NOT 无限挂住定时任务。 */
const DEADLINE_MIN = Math.max(1, Number(val('--deadline-min', '40')) || 40);
const DEADLINE_AT = Date.now() + DEADLINE_MIN * 60_000;
const DO_HARVEST = has('--harvest');
const FORCE_HARVEST = has('--force-harvest'); // 品类/种子表改过后强制重采当天已有报告
const DO_PROBE = has('--probe');
const WRITE = has('--write');
const JSON_OUT = has('--json');
const MIN_WORDS = Math.max(1, Number(val('--min-words', '20')) || 20);
const MIN_GUIDE_WORDS = Math.max(1, Number(val('--min-guide-words', '15')) || 15);
const PRE_MIN_WORDS = Math.max(1, Number(val('--min-words-pre', '12')) || 12);
const PRE_MIN_GUIDE_WORDS = Math.max(1, Number(val('--min-guide-words-pre', '8')) || 8);
const P_LIMIT = Number(val('--p-limit', '3')) || 3;
/* 闸门 2 v2（2026-11-17）：竞对分「老站」与「同批新站」。
   依据 docs/竞对案例分析-2026-11-17.md：Sandustry / Breathedge 2 的 5 个专属站
   全部在发行日 ±6 天内注册、域名年龄 1~3 个月 —— 旧口径把这些同批新站按厚站计 1，
   于是任何有搜索量的新游都被判 P ≥ 3。现在：
     - 老站（域名 ≥180 天 或 sitemap ≥300 条）按原口径计分（厚 1 / 薄 0.5）
     - 新站全部合并，最多计 1
     - 官方 / 发行商 wiki 由 SERP 结论的 --official 直接硬否决，不参与计分
     - 同批密度（发行 ±14 天注册的新站 ≥3）只做标记，不单独否决 */
const OLD_MIN_AGE_DAYS = 180;
const OLD_MIN_URLS = 300;
const COHORT_WINDOW_DAYS = 14;
const WHOIS_CACHE = path.join(ROOT, 'logs', 'whois-cache.json');
/* 原始表（2026-11-17 加）。此前只落 count 聚合 + 队列 5 + 差一点 10，
   「抓了 9,295 行为什么一个都建不了」在事后无法复核 —— 中间 99% 的行蒸发了。
   --dump-rows 把每一行连同「在哪一步被丢掉」写成 JSONL，供人工复核漏斗。 */
const DUMP_ROWS = has('--dump-rows');
/* 路径在这里只存用户给的值，TODAY_ISO 在下面才初始化（直接拼会踩 TDZ） */
const DUMP_ROWS_ARG = val('--dump-rows', null);
/* 生命周期信号（2026-12-01 加）：建站队列逐个判「长期候选 / 周期候选」。
   规则见 docs/STRATEGY-生命周期与止损.md §4.2。--no-lifecycle 关掉（省 5 次 News 请求）。 */
const LIFECYCLE = !has('--no-lifecycle');

const STORE = 'store.steampowered.com';
const pad2 = (n) => String(n).padStart(2, '0');
const NOW = new Date();
const TODAY = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
const TODAY_ISO = `${NOW.getFullYear()}-${pad2(NOW.getMonth() + 1)}-${pad2(NOW.getDate())}`;
const cutISO = new Date(TODAY.getTime() - C_DAYS * 864e5).toISOString().slice(0, 10);

const log = (s = '') => console.log(s);
// 同步睡眠（脚本全同步流程，没有 async 上下文）
const sleepSync = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/* ─── 网络（DNS 投毒：每次现取 IP 再 --resolve，写死必失效）─────────────── */

/** 系统解析器（getaddrinfo 缓存）——2026-11-12 实测它给的 IP 和 dig 给的**不是同一批**，
 *  dig @1.1.1.1 那条经常是连不上的边缘，系统解析的这条能通，所以两条都收。 */
function systemIps(host) {
  try {
    const raw = execFileSync('dscacheutil', ['-q', 'host', '-a', 'name', host], {
      encoding: 'utf8',
      timeout: 5000,
    });
    return [...new Set([...raw.matchAll(/ip_address:\s*([0-9.]+)/g)].map((m) => m[1]))];
  } catch {
    return [];
  }
}

function resolveIps(host) {
  const out = new Set(systemIps(host));
  for (const dns of ['1.1.1.1', '8.8.8.8', '9.9.9.9', '223.6.6.6', '208.67.222.222']) {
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

function curl(url, { ip = null, ips = null, host = null, timeout = 45, connectTimeout = 6 } = {}) {
  const args = [
    '-sS',
    '--http1.1',
    '--compressed',
    '--connect-timeout',
    String(connectTimeout),
    '--max-time',
    String(timeout),
    '-w',
    '\n%{http_code}',
  ];
  // ⚠️ 2026-11-13 更正：curl 8.7 对同一 host 的多个 --resolve **不回落**，只认最后一条
  // （实测：`-dead -good` → 200；`-good -dead` → 000 超时）。旧注释「逐个回退」是误读，
  // 就是它让整天扫描全部 HTTP 0 —— 候选 IP 里只要有死 IP 排在末位就整页失败。
  // 现在只在 curl() 里传**单个** IP，多 IP 轮询由 curlPickIp() 自己循环。
  if (host) for (const x of ips || (ip ? [ip] : [])) args.push('--resolve', `${host}:443:${x}`);
  args.push('-A', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', '-H', 'Accept-Language: en-US,en;q=0.9', url);
  try {
    const raw = execFileSync('curl', args, { encoding: 'utf8', maxBuffer: 32 << 20, timeout: (timeout + 10) * 1000 });
    const cut = raw.lastIndexOf('\n');
    return { status: Number(raw.slice(cut + 1).trim()), body: raw.slice(0, cut) };
  } catch (e) {
    return { status: 0, body: '', error: String(e.message || e).split('\n')[0] };
  }
}

/* 2026-11-12 / 2026-11-13 实测：
   1) 商店边缘会**随机**连上/连不上：同一个 IP 可能连不上，同一时刻另外的 IP 在通。
      所以候选池 = 系统解析 + 5 个公共 DNS 的并集，换个 DNS 就多一条路。
   2) dig @x 和系统解析器（dscacheutil）给的 IP **不是同一批**，两条都收。
   3) **多 --resolve 不回落**（2026-11-13 实测，见 curl 里注释），必须自己逐个 IP 试：
      先试 system DNS（不带 --resolve，curl 自己做多地址尝试，最省事），再逐个 --resolve。
   4) 单页 --compressed 约 16KB；成功的连接 1.5–2s，失败是 connect 阶段 3s 超时。
      命中过的好 IP 记在 GOOD_IP，后续请求直接用它，实测同一个 IP 能用很久。 */
const IP_TTL = 10 * 60_000;
const IP_CACHE = new Map(); // host -> { ips, at }
const GOOD_IP = new Map(); // host -> 最近一次 200 的 IP

function cachedIps(host) {
  const hit = IP_CACHE.get(host);
  if (hit && Date.now() - hit.at <= IP_TTL && hit.ips.length) return hit.ips;
  const ips = resolveIps(host);
  IP_CACHE.set(host, { ips, at: Date.now() });
  return ips;
}

/** 逐个 IP 试同一个 URL：null = 不带 --resolve（交给 curl 用系统 DNS 多地址尝试）。
 *  2026-11-13 实测顺序：系统 DNS 最靠谱（裸 curl 反复 200，且 curl 自己在多个地址间挑），
 *  其次是上次命中过的 IP，最后才是 dig 出来那批（本次实测 5 个里 3 个连不上，每个要空等连接超时）。 */
function curlPickIp(url, host, { timeout = 20, connectTimeout = 3 } = {}) {
  const good = GOOD_IP.get(host);
  const ips = cachedIps(host).slice(0, 4);
  const order = [null, ...(good ? [good] : []), ...ips];
  let last = { status: 0, body: '' };
  const seen = new Set();
  for (const ip of order) {
    const key = ip ?? '(system)';
    if (seen.has(key)) continue;
    seen.add(key);
    const r = curl(url, { ip, host: ip ? host : null, timeout, connectTimeout });
    if (r.status === 200) {
      if (ip) GOOD_IP.set(host, ip);
      return r;
    }
    if (r.status !== 0) return r; // 403/429 是服务端表态，换 IP 没用
    last = r;
  }
  return last;
}

/** 商店请求：curlPickIp 逐 IP 试，整轮失败再重解析一次。 */
function curlWithIp(url, { timeout = 20, attempts = 2 } = {}) {
  let last = { status: 0, body: '' };
  for (let i = 0; i < attempts; i++) {
    last = curlPickIp(url, STORE, { timeout });
    if (last.status === 200) return last;
    if (last.status !== 0) return last; // 429/403 重试没用
    IP_CACHE.delete(STORE); // 全部 IP 不通 → 下一轮重新解析
    sleepSync(1200);
  }
  return last;
}

function searchPage(start, extra) {
  const url =
    `https://${STORE}/search/results/?query&start=${start}&count=100${extra}` +
    `&infinite=1&json=1&cc=us&l=english`;
  const r = curlWithIp(url, { timeout: 15 });
  if (r.status === 200) {
    try {
      const j = JSON.parse(r.body);
      return { ok: true, status: 200, html: j.results_html || '', total: Number(j.total_count) || 0 };
    } catch {
      return { ok: false, status: 200, rows: [], total: 0, parseError: true };
    }
  }
  return { ok: false, status: r.status, rows: [], total: 0 };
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
    .readFileSync(path.join(ROOT, 'logs/deploy-log.jsonl'), 'utf8')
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

/* 第三道已建站判定：读每个站 `lib/seo-config.ts` 的站点名（= 官方游戏名 + " Wiki"），归一化后
   与 slug 比较。2026-12-29 实测：LYSSA: Goddess of Rage 的 slug 是 `lyssagoddessofrage`，站目录是
   `lyssawiki`、看板名 `lyssawiki.vercel.app` —— builtSlugs 没有、builtNames 前缀匹配
   `lyssawiki` 也不以 `lyssagoddessofrage` 开头 → 已建 22 天的站仍进了队列。标题归一化后去掉 wiki
   尾巴 = `lyssagoddessofrage`，精确命中。 */
const builtTitles = (() => {
  const out = [];
  let dirs = [];
  try {
    dirs = fs.readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory() && /wiki$/.test(d.name)).map((d) => d.name);
  } catch {
    return out;
  }
  for (const dir of dirs) {
    try {
      const src = fs.readFileSync(path.join(ROOT, dir, 'lib/seo-config.ts'), 'utf8');
      const m = src.match(/\bname:\s*["']([^"']+)["']/);
      if (!m) continue;
      const t = slugify(m[1].replace(/\s*wiki\s*$/i, ''));
      if (t.length >= 4) out.push(t);
    } catch {
      /* 该站没有 seo-config 或读不到 → 跳过 */
    }
  }
  return out;
})();

const isBuilt = (slug) => {
  if (builtSlugs.has(slug)) return true;
  if (fs.existsSync(path.join(ROOT, `${slug}wiki`))) return true;
  const n = slugify(slug);
  if (n.length >= 4 && builtNames.some((b) => b.startsWith(n))) return true;
  return n.length >= 4 && builtTitles.includes(n);
};

/* ─── ① 拉三个池 ────────────────────────────────────────────────────────── */

const seen = new Map(); // appid -> row（pool 字段 = A/B/C，去重优先级 C > B > A）
const fetchedRows = { C: 0, B: 0, A: 0 };
const pageInfo = {
  C: { pages: 0, stopped: '', oldest: null },
  B: { pages: 0, stopped: '', oldest: null },
  A: { pages: 0, stopped: '', oldest: null },
};

/** 单页拉取（含重试）：连接失败 → 换一批 IP 重试；429 → 长退避。
 *  2026-11-12 实测：连翻 30 页（约 50s）后 Steam 开始回 429，而且 429 会**跨池延续**，
 *  B/A 池的首屏直接被打掉。所以 429 必须整轮退避，不能只退避「当前页」。
 *  2026-11-13 实测：store 的「连不上」是成片出现的（同一分钟系统 DNS 和 5 个公共 DNS 的 IP 全挂，
 *  TCP 443 能连上但 TLS 握手超时），短退避救不回来；好窗口只有几分钟到十几分钟，且说不准什么时候来。
 *  所以失败就按 3s→30s 递增一直重试，直到整轮时间预算（--deadline-min，默认 40 分钟）用完 ——
 *  「先探测再跑」没用：探测通过的那一秒可能刚好是窗口尾巴（2026-11-13 23:10 实测踩过）。 */
function fetchPage(start, extra) {
  let r = searchPage(start, extra);
  let wait = 3000;
  while (!r.ok && Date.now() < DEADLINE_AT) {
    if (r.status === 429) sleepSync(Math.max(20000, wait * 3));
    else if (r.status === 0) sleepSync(wait);
    else return r; // 403 之类换 IP 也没用
    IP_CACHE.delete(STORE); // 强制重新解析，换一批边缘 IP
    GOOD_IP.delete(STORE);
    r = searchPage(start, extra);
    wait = Math.min(30000, Math.round(wait * 1.6));
  }
  return r;
}

/**
 * 通用翻页器。onRows 返回 true 表示「已越过窗口边界，可以停」。
 */
function pageThrough(pool, extra, onRows) {
  for (let page = 0; page < MAX_PAGES; page++) {
    const start = page * 100;
    const r = fetchPage(start, extra);
    if (!r.ok) {
      const timedOut = Date.now() >= DEADLINE_AT;
      if (page === 0) {
        log(
          `  ✗ 池 ${pool} 首屏拉取失败（HTTP ${r.status}${r.parseError ? ' 解析失败' : ''}）——记「不可判定」，MUST NOT 当 0 候选。` +
            (timedOut ? `（已用尽 ${DEADLINE_MIN} 分钟时间预算）` : ''),
        );
        pageInfo[pool].stopped = timedOut ? `首屏失败 HTTP ${r.status}（时间预算用尽）` : `首屏失败 HTTP ${r.status}`;
        return;
      }
      log(`  ⚠️ 池 ${pool} 第 ${page + 1} 页失败（HTTP ${r.status}），以已取为准`);
      pageInfo[pool].stopped = timedOut ? `第 ${page + 1} 页失败（时间预算用尽）` : `第 ${page + 1} 页失败`;
      return;
    }
    const rows = parseRows(r.html, pool);
    pageInfo[pool].pages++;
    fetchedRows[pool] += rows.length;
    if ((page + 1) % 10 === 0) log(`    …池 ${pool} 已翻 ${page + 1} 页 / ${fetchedRows[pool]} 行`);
    const dated = rows.map((x) => x.releaseDate).filter(Boolean).sort();
    if (dated.length) pageInfo[pool].oldest = pageInfo[pool].oldest ? [pageInfo[pool].oldest, dated[0]].sort()[0] : dated[0];
    const stop = onRows(rows);
    if (!rows.length || rows.length < 100) {
      pageInfo[pool].stopped = '列表到底';
      return;
    }
    if (stop) {
      pageInfo[pool].stopped = '已翻到窗口边界';
      return;
    }
    sleepSync(1200); // 2026-11-12：350ms 连翻 30 页就被 429，放慢到 1.2s/页
  }
  pageInfo[pool].stopped = '到达页数上限';
}

const addRow = (row, pool) => {
  const prev = seen.get(row.appid);
  // 去重优先级：C > B > A（同一个游戏同时出现在 EA 池和发售池时，按发售池口径算）
  const rank = { C: 0, B: 1, A: 2 };
  if (!prev || rank[pool] < rank[prev.pool]) {
    row.pool = pool;
    seen.set(row.appid, row);
  }
};

const cutB = new Date(TODAY.getTime() - EA_MAX_AGE * 864e5).toISOString().slice(0, 10);
const preMinISO = new Date(TODAY.getTime() + PRE_MIN * 864e5).toISOString().slice(0, 10);
const preMaxISO = new Date(TODAY.getTime() + PRE_MAX * 864e5).toISOString().slice(0, 10);
const todayISO = TODAY.toISOString().slice(0, 10);

log(
  `▶ 三池：A 前瞻 T+${PRE_MIN}~T+${PRE_MAX} ｜ B EA ${EA_MIN_AGE}~${EA_MAX_AGE} 天·仅限在营 EA（评测 ≥ ${EA_MIN_REVIEWS}）` +
    ` ｜ C 发售 最近 ${C_DAYS} 天（评测 ≥ ${MIN_REVIEWS}）`,
);

/* C 池：已发售（Released_DESC） */
if (POOL_C) {
  pageThrough('C', `&sort_by=Released_DESC&category1=998`, (rows) => {
    for (const row of rows) addRow(row, 'C');
    const oldest = rows.map((x) => x.releaseDate).filter(Boolean).sort()[0];
    return Boolean(oldest && oldest < cutISO);
  });
  log(`  C 池（已发售）：${pageInfo.C.pages} 页 / ${fetchedRows.C} 行 / 最早 ${pageInfo.C.oldest || '—'}（${pageInfo.C.stopped}）`);
}

/* B 池：进入 EA 30~180 天的在营 EA 游戏。
   2026-11-11 改：旧写法用 `sort_by=Reviews_DESC`（全时期最热，Rust/PUBG 级别，对最近机会零信息量）。
   现在按「进入 EA 的日期」翻页，窗口 = EA_MIN_AGE..EA_MAX_AGE；不做增速预测，
   2026-11-13 起排序第一键是评测速度 reviews/ageDays（绝对值会让 170 天的老 EA 永远占位）。 */
if (POOL_B) {
  pageThrough('B', `&tags=493&sort_by=Released_DESC&category1=998`, (rows) => {
    for (const row of rows) addRow(row, 'B');
    const oldest = rows.map((x) => x.releaseDate).filter(Boolean).sort()[0];
    return Boolean(oldest && oldest < cutB);
  });
  log(`  B 池（EA 在营）：${pageInfo.B.pages} 页 / ${fetchedRows.B} 行 / 最早 ${pageInfo.B.oldest || '—'}（${pageInfo.B.stopped}）`);
}

/* A 池：未发售，T+PRE_MIN ~ T+PRE_MAX。
   `filter=comingsoon` 默认按发售日升序（2026-11-11 实测：17,953 条，Nov 11–13 约 5 页），
   所以必须从今天开始翻到窗口起点，越过 T+PRE_MAX 即停。 */
if (POOL_A) {
  pageThrough('A', `&filter=comingsoon&category1=998`, (rows) => {
    const dated = rows.map((x) => x.releaseDate).filter(Boolean).sort();
    for (const row of rows) addRow(row, 'A');
    // 升序列表：最晚的那条都超过窗口上界 → 后面全是更远的，停
    return Boolean(dated.length && dated[dated.length - 1] > preMaxISO);
  });
  log(`  A 池（未发售）：${pageInfo.A.pages} 页 / ${fetchedRows.A} 行 / 最晚 ${pageInfo.A.oldest || '—'}（${pageInfo.A.stopped}）`);
}

log(`  去重后 ${seen.size} 个（C ${[...seen.values()].filter((r) => r.pool === 'C').length} / B ${[...seen.values()].filter((r) => r.pool === 'B').length} / A ${[...seen.values()].filter((r) => r.pool === 'A').length}）`);

/* ─── ② 预筛（分池资质）──────────────────────────────────────────────────── */

const candidates = { A: [], B: [], C: [] };
const skipCount = { built: 0, noDate: 0, tooFewReviews: 0, outOfWindow: 0 };
/** 漏斗原始表：每行都留着，decision 记「它停在哪一步」（--dump-rows 时落盘）。 */
const funnelRows = [];

for (const row of [...seen.values()]) {
  funnelRows.push(row);
  row.slug = slugify(row.name);
  if (!row.slug) {
    row.decision = 'noSlug';
    continue;
  }
  if (isBuilt(row.slug)) {
    skipCount.built++;
    row.decision = 'built';
    continue;
  }
  if (!row.releaseDate) {
    skipCount.noDate++;
    row.decision = 'noDate';
    continue;
  }
  row.ageDays = Math.floor((TODAY - new Date(row.releaseDate + 'T00:00:00Z')) / 864e5);
  row.daysToRelease = -row.ageDays;

  if (row.pool === 'C') {
    if (row.ageDays < 0 || row.ageDays > C_DAYS) {
      skipCount.outOfWindow++;
      row.decision = 'outOfWindow';
      continue;
    }
    if (row.reviews < MIN_REVIEWS) {
      skipCount.tooFewReviews++;
      row.decision = 'tooFewReviews';
      continue;
    }
    row.decision = 'pool';
    candidates.C.push(row);
  } else if (row.pool === 'B') {
    // MUST NOT 用 `row.tags.includes(493)` 判 EA：搜索结果卡的 data-ds-tagids 只给该游戏
    // 的前 7 个热门标签，493 很少出现（2026-11-11 实测 25 行里只有 2 行带），用它判会把
    // 整个 B 池筛空。EA 资格由搜索串 `tags=493` 在服务端保证，这里不再重复判定。
    if (row.ageDays < EA_MIN_AGE || row.ageDays > EA_MAX_AGE) {
      skipCount.outOfWindow++;
      row.decision = 'outOfWindow';
      continue;
    }
    if (row.reviews < EA_MIN_REVIEWS) {
      skipCount.tooFewReviews++;
      row.decision = 'tooFewReviews';
      continue;
    }
    row.decision = 'pool';
    candidates.B.push(row);
  } else if (row.pool === 'A') {
    if (row.releaseDate < preMinISO || row.releaseDate > preMaxISO) {
      skipCount.outOfWindow++;
      row.decision = 'outOfWindow';
      continue;
    }
    row.decision = 'pool';
    candidates.A.push(row);
  }
}

log(
  `  预筛：A ${candidates.A.length} / B ${candidates.B.length} / C ${candidates.C.length}` +
    ` ｜ 已建站 ${skipCount.built} ｜ 无日期 ${skipCount.noDate} ｜ 评测不足 ${skipCount.tooFewReviews} ｜ 窗口外 ${skipCount.outOfWindow}`,
);

/* ─── 类型闸：用 store appdetails 判「是不是攻略站能做的游戏」────────────────
   2026-11-11 实测：评测数与攻略型词几乎不相关（ROB RUN 8,595 评测 / 攻略型词 2；
   Queen's Domain 3,756 / 8）。所以采词前先用官方 genres 排掉 meme/派对/挂机/软件，
   把采词预算留给「有系统可写」的游戏。appdetails 同时给出视频/截图数，A 池用它判素材。 */

const GUIDE_GENRES = new Set(['Action', 'Adventure', 'RPG', 'Strategy', 'Simulation', 'Massively Multiplayer', 'Free to Play']);
const NON_GAME_GENRES = new Set([
  'Animation & Modeling', 'Video Production', 'Utilities', 'Design & Illustration',
  'Audio Production', 'Education', 'Software Training', 'Web Publishing', 'Game Development', 'Photo Editing',
]);
const NAME_BLACKLIST = /\b(demo|playtest|soundtrack|artbook|wallpaper|benchmark|dlc|season pass|supporter pack)\b/i;

const DETAIL_CACHE = new Map();
function appDetails(appid) {
  if (DETAIL_CACHE.has(appid)) return DETAIL_CACHE.get(appid);
  const url = `https://${STORE}/api/appdetails?appids=${appid}&l=english&cc=us`;
  let out = null;
  const r = curlWithIp(url, { timeout: 12 });
  if (r.status === 200) {
    try {
      const d = JSON.parse(r.body)[String(appid)]?.data;
      if (d) {
        out = {
          name: d.name,
          comingSoon: Boolean(d.release_date?.coming_soon),
          date: d.release_date?.date || '',
          genres: (d.genres || []).map((g) => g.description),
          categories: (d.categories || []).map((c) => c.description),
          dlc: (d.dlc || []).length,
          movies: (d.movies || []).length,
          shots: (d.screenshots || []).length,
          developers: d.developers || [],
          publishers: d.publishers || [],
          shortDescription: d.short_description || '',
        };
      }
    } catch {
      out = null;
    }
  }
  DETAIL_CACHE.set(appid, out);
  return out;
}

/* EA 状态：B 池到底在筛「还在 EA 的游戏」还是「刚从 EA 转正的游戏」？
   2026-11-12 实测：`tags=493` 是社区标签，EA 转正后仍会留着 —— Valheim / RuneScape: Dragonwilds /
   Scrap Mechanic / TCG Card Shop Simulator 当天全在 B 池里，而它们都已经 1.0 转正。也就是说
   旧逻辑筛的是「EA 出身 + 最近 30~180 天发售」，不是「当前在营 EA」，与「EA 阶段就建站」的
   初衷相反。store 搜索结果的 release_date 对两种游戏都是「当前发售日」，分不出来；
   appdetails 也没有 EA 标志。可用的官方信号是 IStoreBrowseService（store 前端自用的公开接口）：
     在营 EA  → item.is_early_access = true / release.is_early_access = true
     EA 转正  → release.release_from_early_access_date 有值、is_early_access 缺失
   取不到就记 unknown，MUST NOT 当 exited（取不到 ≠ 已转正）。

   2026-11-13 两处改动（others/B池模拟-2026-11-13.md）：
   1) 改成**批量**（一次 50 个 appid）。旧写法逐个请求，B 池 87 个候选要 87 次往返，实跑时
      经常一大半失败 → 11-13 当天 18 个里 14 个 unknown，等于没判。
   2) 加**多 IP 轮询 + 整轮重试**。api.steampowered.com 与 store 一样会随机连不通，单发一次
      必挂；curlPickIp 逐个 IP 试，整轮失败再重解析一遍（多 --resolve 不回落，见 curl 里注释）。 */
const API = 'api.steampowered.com';

function apiCurl(url, { timeout = 15, attempts = 3 } = {}) {
  let last = { status: 0, body: '' };
  for (let i = 0; i < attempts; i++) {
    last = curlPickIp(url, API, { timeout });
    if (last.status === 200) return last;
    if (last.status !== 0) return last; // 4xx/5xx 重试没用
    IP_CACHE.delete(API); // 全部 IP 不通 → 下一轮重新解析
    sleepSync(1200);
  }
  return last;
}

const EA_CACHE = new Map(); // appid -> {inEA, releasedFromEA, eaStart} | null
/** 批量判 EA 状态，返回与入参等长的数组（取不到的元素是 null） */
function eaStates(appids) {
  const need = [...new Set(appids.map(String))].filter((a) => !EA_CACHE.has(a));
  const fetchChunks = (list) => {
    for (let i = 0; i < list.length; i += 50) {
      const chunk = list.slice(i, i + 50);
      const payload = {
        ids: chunk.map((a) => ({ appid: Number(a) })),
        context: { language: 'english', country_code: 'US' },
        data_request: { include_release: true },
      };
      const url = `https://${API}/IStoreBrowseService/GetItems/v1/?input_json=${encodeURIComponent(JSON.stringify(payload))}`;
      const r = apiCurl(url);
      let items = null;
      if (r.status === 200) {
        try {
          items = JSON.parse(r.body)?.response?.store_items || [];
        } catch {
          items = null;
        }
      }
      if (items) {
        for (const it of items) {
          const inEA = Boolean(it.is_early_access || it.release?.is_early_access);
          EA_CACHE.set(String(it.appid), {
            inEA,
            releasedFromEA: Boolean(it.release?.release_from_early_access_date),
            eaStart: it.release?.steam_release_date || null,
          });
        }
      }
      for (const a of chunk) if (!EA_CACHE.has(a)) EA_CACHE.set(a, null); // 取不到 = unknown
      log(`    EA 状态 ${Math.min(i + 50, list.length)}/${list.length}（本批 ${items ? items.length : '失败'} 个）`);
    }
  };
  fetchChunks(need);
  /* 第二遍：只补首轮没取到的那些。unknown 会把「已转正」漏回 B 池，不能就这么收工
     （2026-11-13 旧版单发请求，18 个里 14 个 unknown，等于没判）。 */
  const failed = need.filter((a) => EA_CACHE.get(a) === null);
  if (failed.length) {
    log(`    EA 状态补采 ${failed.length} 个（首轮未取到）`);
    for (const a of failed) EA_CACHE.delete(a);
    sleepSync(3000);
    IP_CACHE.delete(API);
    fetchChunks(failed);
  }
  return appids.map((a) => EA_CACHE.get(String(a)) ?? null);
}

/** 返回 null = 通过；返回字符串 = 拒绝原因 */
function typeGate(row) {  if (NAME_BLACKLIST.test(row.name)) return '名称含 demo/DLC/原声等非本体系列';
  const d = appDetails(row.appid);
  if (!d) return null; // 取不到 ≠ 没有：不拦，记 不可判定
  row.detail = d;
  if (d.categories.includes('Game demo')) return '商店页标注为 demo';
  if (d.genres.some((g) => NON_GAME_GENRES.has(g))) return `软件/工具类（${d.genres.join('/')}）`;
  if (!d.genres.some((g) => GUIDE_GENRES.has(g))) return `非攻略型类型（${d.genres.join('/') || '无 genres'}）`;
  if (row.pool === 'A' && d.shots < 3) return `素材不足（截图 ${d.shots} 张）`;
  return null;
}

/* ─── 生命周期信号（2026-12-01 加，规则见 STRATEGY-生命周期与止损 §4.2）──────
   绿灯 ≥2 → 长期候选；红灯 ≥2 → 周期候选；其余 → 未定。
   **只数能核实的字段**，核不到的进 `unchecked` 且不计票 —— MUST NOT 用类型感觉补票。

   数据源与边界：
   - 多人/合作：store `categories`（Multi-player / Co-op / Online PvP …）+ genres 的
     Massively Multiplayer。官方字段。
   - 持续更新：Steam News 最近一条公告是否 ≤90 天（ISteamNews，官方公告）；
     取不到记 `未核`，MUST NOT 当「没更新」。有 ≥2 个 DLC 或 B 池已判在营 EA 也算。
   - 模拟/经营/沙盒：genres 含 Simulation / Strategy。官方字段。
   - 创意工坊：categories 含 Steam Workshop。官方字段。
   - 系列/续作：标题里的续作编号 / Remaster / Remake —— 是**推断**，报告里带「标题推断」后缀。
   - Build/职业/卡组深度：**商店页没有这个字段**，脚本一律记未核，由主 Agent 人工判。
   - 评测是否集中首月：需要历史评测曲线，脚本拿不到 → 未核（不投红灯票）。
   A 池（未发售）没有「更新频率 / 评测节奏」可言，红灯项一律转未核，不判周期。 */
const NEWS_CACHE = new Map(); // appid -> {daysAgo} | null
let newsDown = 0; // 连续请求失败计数：API 断了就别每个候选都等一轮（5 个候选 × 逐 IP 超时会拖几分钟）
function lastAnnouncementDays(appid) {
  if (NEWS_CACHE.has(appid)) return NEWS_CACHE.get(appid);
  if (newsDown >= 3) return null; // 本轮记未核，不再试
  const url = `https://${API}/ISteamNews/GetNewsForApp/v2/?appid=${appid}&count=5&maxlength=1&feeds=steam_community_announcements`;
  const r = apiCurl(url, { attempts: 1, timeout: 10 });
  let out = null;
  if (r.status === 200) {
    try {
      const items = JSON.parse(r.body)?.appnews?.newsitems || [];
      const latest = items.reduce((m, it) => Math.max(m, Number(it.date) || 0), 0);
      if (latest) out = { daysAgo: Math.floor((Date.now() / 1000 - latest) / 86400) };
    } catch {
      out = null;
    }
  } else {
    newsDown++;
  }
  NEWS_CACHE.set(appid, out);
  return out;
}

const MP_CATS = new Set([
  'Multi-player', 'Co-op', 'Online Co-op', 'Online PvP', 'PvP',
  'Shared/Split Screen Co-op', 'Shared/Split Screen PvP', 'Cross-Platform Multiplayer', 'MMO',
]);
const SERIES_TITLE = /\b(?:II|III|IV|V|VI|[2-9])\b|remaster|remake|definitive edition|enhanced edition/i;
const REMAKE_TITLE = /\bremaster|remake\b/i;

const LIFECYCLE_CACHE = new Map(); // appid -> lifecycle
function lifecycleSignals(row) {
  if (LIFECYCLE_CACHE.has(row.appid)) {
    const hit = LIFECYCLE_CACHE.get(row.appid);
    row.lifecycle = hit;
    return hit;
  }
  const d = row.detail || appDetails(row.appid);
  let out;
  if (!d) {
    out = {
      verdict: '未核', green: [], red: [], unchecked: ['商店页取不到（appdetails 不可达）'], sources: [],
    };
  } else {
    const cats = d.categories || [];
    const gens = d.genres || [];
    const unreleased = row.pool === 'A' || d.comingSoon;
    const mp = cats.some((c) => MP_CATS.has(c)) || gens.includes('Massively Multiplayer');
    const workshop = cats.includes('Steam Workshop');
    const sim = gens.includes('Simulation') || gens.includes('Strategy');
    const dlcN = d.dlc ?? 0;
    const news = lastAnnouncementDays(row.appid); // null = 取不到
    const inEA = row.eaState === 'in-ea' ? true : row.eaState === 'exited' ? false : null;
    const green = [];
    const red = [];
    const unchecked = [];
    const sources = ['appdetails'];

    if (mp) green.push('多人/合作/在线PvP');

    /* 「近 90 天有公告」对刚发售的游戏是恒真（发售公告本身就是 0 天前），
       不构成「持续运营」的证据 → 上线不足 90 天的一律记未核，既不投绿灯也不投红灯。 */
    const young = unreleased || (row.ageDays != null && row.ageDays < 90);
    if (news && news.daysAgo <= 90 && !young) {
      green.push(`近90天更新（${news.daysAgo} 天前）`);
      sources.push('ISteamNews');
    } else if (dlcN >= 2) {
      green.push(`有 DLC（${dlcN} 个）`);
    } else if (inEA) {
      green.push('在营 EA（有路线图）');
      sources.push('IStoreBrowseService');
    } else if (news === null) {
      unchecked.push('更新频率（News 接口不可达）');
    } else if (young) {
      unchecked.push(unreleased ? '更新频率（未发售）' : '更新频率（上线不足 90 天，无法判定）');
    } else {
      red.push(`近90天无公告且无 DLC（最近 ${news.daysAgo} 天前）`);
      sources.push('ISteamNews');
    }

    if (sim) green.push('模拟/经营/沙盒');
    if (workshop) green.push('创意工坊');
    if (SERIES_TITLE.test(d.name || row.name)) green.push('系列/续作（标题推断）');

    if (!mp && !workshop) {
      if (unreleased) unchecked.push('多人/工坊（未发售，无法判定运营形态）');
      else red.push('无多人/无工坊');
    }
    if (REMAKE_TITLE.test(d.name || row.name)) {
      if (unreleased) unchecked.push('重制/合集（未发售）');
      else red.push('重制/合集（标题推断）');
    }
    unchecked.push('Build/职业/卡组深度（商店页无此字段，需人工判）');
    unchecked.push('评测是否集中首月（无历史评测曲线）');

    const verdict =
      green.length >= 2 ? '长期候选' : red.length >= 2 ? '周期候选' : unreleased ? '未定（未发售）' : '未定';
    out = {
      verdict, green, red, unchecked, sources,
      newsDays: news ? news.daysAgo : null,
      dlc: dlcN,
      multiplayer: mp,
      workshop,
      unreleased,
    };
  }
  LIFECYCLE_CACHE.set(row.appid, out);
  row.lifecycle = out;
  return out;
}

/* B 池资格闸（2026-11-13 新增）：只留「当前仍在 EA」。
   模拟数据（others/B池模拟-2026-11-13.md）：现行 30~180 天 + ≥300 评测命中 87 个，其中 36 个
   （41%）不是 in-ea，而且按评测数排的前 6 名全是 1.0 已转正（Valheim 268,112 / Scrap Mechanic
   48,214 / TCG Card Shop 34,431 / RuneScape: Dragonwilds 26,988 …）——它们永远占满 B 池配额。
   exited 一律不进 B 池；unknown 保留（取不到 ≠ 已转正，MUST NOT 当 exited 筛掉）。 */
const eaStateStat = { inEa: 0, exited: 0, unknown: 0 };
if (POOL_B && candidates.B.length) {
  const states = eaStates(candidates.B.map((r) => r.appid));
  const kept = [];
  candidates.B.forEach((row, i) => {
    const s = states[i];
    row.eaState = s === null ? 'unknown' : s.inEA ? 'in-ea' : 'exited';
    eaStateStat[row.eaState === 'in-ea' ? 'inEa' : row.eaState === 'exited' ? 'exited' : 'unknown']++;
    if (row.eaState === 'exited') {
      /* 这一闸在预筛之后，--dump-rows 的 decision 还是 'pool' —— 不覆盖的话
         已转正的站会被算进「入池」，B 池数量虚高（2026-11-17 实测 58 vs 真值 43）。 */
      row.decision = 'exitedEA';
      return;
    }
    kept.push(row);
  });
  log(`  B 池 EA 判定：在营 ${eaStateStat.inEa} ｜ 已转正 ${eaStateStat.exited}（已剔除）｜ 不可判定 ${eaStateStat.unknown}`);
  candidates.B = kept;
}

const SHORTLIST = { A: Math.max(MAX_A * 3, 8), B: Math.max(MAX_B * 3, 8), C: Math.max(MAX_C * 3, 8) };
/* 排序第一键 2026-11-13 由「评测绝对值」改「评测速度 reviews/ageDays」——**只改 B 池**。
   理由（others/B池模拟-2026-11-13.md §七）：绝对值下，在 EA 里挂了 170 天的游戏永远压住刚进 EA 的
   —— 改前 B 池前 3 是 Paralives(172d) / DRG: Rogue Core(177d) / Tyr(72d)，加在营 EA 闸也没用，
   因为闸只筛掉已转正，筛不掉「老」。速度是「多少人在多短时间里愿意写评测」，才是需求强度的信号。
   绝对值留作第二键（速度相同再比体量），MUST NOT 把绝对值放回 B 池第一键。
   **C 池不换**：窗口上限本来就 30 天，不存在「老游戏占位」；而速度在 D+0~3 是小样本噪声 ——
   2026-11-13 用同一份数据模拟，速度排进前面的是 Warota: I Live Next to The Demon（51 评测 / 1 天）、
   Rejected Draft（92 / 2 天），绝对值排的是 Enshrouded / Silica / One Way Tickets 这种真量级。 */
const velocity = (r) => (r.reviews ?? 0) / Math.max(1, r.ageDays ?? 1);
const sortShort = {
  /* A 池没有评测数可用。2026-11-26 把「离发售越远越先」改成「离发售越近越先」：
     反过来排的话，2 个采词名额每天给的都是 T+21 的候选，而 Suggest 要到临近发售才长出
     codes / tier list 这类后缀 —— 11-20~26 每天 A 池都采到 0 词，等于 10% 预算稳定空转。
     近的先采，发售前 3–5 页骨架仍然来得及（A 池不发长文）。 */
  A: (a, b) => a.daysToRelease - b.daysToRelease || b.reviews - a.reviews || a.name.localeCompare(b.name),
  B: (a, b) => velocity(b) - velocity(a) || b.reviews - a.reviews || a.name.localeCompare(b.name),
  C: (a, b) => b.reviews - a.reviews || a.ageDays - b.ageDays || a.name.localeCompare(b.name),
};

/* 攻略型/信息型分类正则（2026-11-26 从 ③ 上移到此处）：
   reportState 在短名单排序里就要读报告，而 parseReport 是函数声明、会提前被调用——
   原来这两个 const 定义在 ③ 段，早调用会踩 TDZ（`Cannot access before initialization`）。
   ⚠️ 新增分类 MUST 同步加进这个正则，否则该分类的词既不算攻略型也不算信息型 ——
   只占总数的空洞，闸门 1 会用偏小的攻略型词去判生死（2026-11-12：Mods/Maps/Modes/Settings
   四类漏在这里，GROUND BRANCH 攻略型词被算成 61 而不是 138）。当前攻略型 13 类，见 docs 4.3。 */
const GUIDE_CATS = /^(Codes|Tier List|Best\/Ranking|Boss\/Characters|Build\/Class|Weapons\/Gear|Mods|Maps|Modes\/Missions|Settings\/Controls|How-to|Guide\/Beginner|Co-op\/Multiplayer)/;
const INFO_CATS = /^(Info|Other)/;

/* ─── 报告状态（2026-11-26 加，服务采词轮转 + 历史候选顺延）──────────────────
   parseReport 只读 markdown 头，分不出「真没需求」和「整轮请求失败」：
   2026-11-24 Queen's Domain 21/21 请求全失败，报告头写着 0 词，扫描判「词不足 0<20」，
   次日采到 111 词就建了站。所以这里同时读 .data/<slug>.json 的 runs[] 最后一条，
   failures>0 且 raw=0 的一律当「没有可用报告」，让候选回到 tier 0 重采。 */
const REPORT_STATE_CACHE = new Map();
function reportState(slug) {
  if (REPORT_STATE_CACHE.has(slug)) return REPORT_STATE_CACHE.get(slug);
  const rep = parseReport(slug);
  let failed = false;
  if (rep) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'keyword-results', '.data', `${slug}.json`), 'utf8'));
      const last = (data.runs ?? []).at(-1);
      failed = Boolean(last && last.failures > 0 && last.raw === 0);
    } catch {
      /* 没有 .data（老报告）→ 不算失败 */
    }
  }
  const usable = rep && !failed ? rep : null;
  const ageDays = usable?.collectedAt
    ? Math.max(0, Math.floor((TODAY - new Date(`${usable.collectedAt}T00:00:00Z`)) / 864e5))
    : Infinity;
  const state = {
    rep: usable,
    failed,
    ageDays,
    // tier 0 从没采过（或报告是失败产物）→ 必须采；tier 1 过期 → 该重采；
    // tier 2 最近测过 → 排最后，且不占今天的采词名额
    tier: !usable ? 0 : ageDays >= ROTATE_DAYS ? 1 : 2,
  };
  REPORT_STATE_CACHE.set(slug, state);
  return state;
}

const shortlist = {};
const typeRejected = { A: [], B: [], C: [] };
/* 闸门 3（可写性 / 撞名）排除名单，见 serp-verdict.mjs 的 GATE3_FILE 注释。
   放在类型闸之前：撞名候选连采词预算都不该占，否则它每天重排进 A 池前 8，
   真正的候选永远轮不到（与 11-14~16 队列空转同一失效模式）。 */
const gate3Rejects = loadGate3Rejects();
const gate3Rejected = { A: [], B: [], C: [] };
/* 闸门 2（竞争）的 SERP 结论同样必须在采词前生效（2026-11-17 加）。
   失效模式：11-16 21:00 ~ 11-17 21:00 连续 3 轮 `过闸1 6 / 可建 0`，
   那 6 个候选（CoD MW4 / Tyr / Phantom Blade Zero / OpenFront / Sandustry /
   Breathedge 2）早已落盘 P_eff=3、30 天内不重判，却每轮仍占 6 个采词名额，
   更深处的候选采不到词、永远进不了 gate1 —— 队列空转不是「没有游戏」，
   是名额被已判死的候选锁住了。判据与 ④b 同源（loadVerdicts + TTL）。 */
const serpVerdictsEarly = loadVerdicts();
const serpPreRejected = { A: [], B: [], C: [] };
/* 品类多样化配额（2026-11-17 加）：同池同 genres[0] 在短名单里最多 2 个。
   失效模式：2026-11-17 的 C 池 12 个短名单里 Football Manager 27 / Football Life Simulator /
   Horses of Hoofprint Bay 占掉 3 个，都是体育经营模拟，采词结果高度同质；而采词配额只有 20 个，
   名额比候选稀缺得多。被配额挤掉的候选不丢，主循环填不满时按原排序补回（见 deferred）。 */
const GENRE_CAP = 2;
for (const p of ['A', 'B', 'C']) {
  const picked = [];
  const deferred = [];
  const genreCount = {};
  /* 品类配额会让循环往更深处扫（每个候选一次 appdetails），加个上限：
     扫到 6 倍短名单还没填满就收手，剩下的用 deferred 补。 */
  const scanCap = SHORTLIST[p] * 6;
  let scanned = 0;
  /* 短名单顺序（2026-11-26 改）：
     ① 从没采过的（tier 0）与报告过期的（tier 1）按 **2:1 穿插**，tier 1 里最老的先插 ——
        只按 tier 排的话 C 池 1,364 个 tier 0 会永远占满短名单，过期报告一次也重采不到，
        而「窗口滚动 = 天然复采」正是靠重采生效的（Queen's Domain 11-22 采到 50 词、
        11-24 重采到 111 词才过闸）。
     ② 最近采过的（tier 2）垫底，只在短名单没填满时补位（它们今天不占采词名额）。 */
  const sortBy = sortShort[p];
  const t0 = candidates[p].filter((r) => reportState(r.slug).tier === 0).sort(sortBy);
  const t1 = candidates[p]
    .filter((r) => reportState(r.slug).tier === 1)
    .sort((a, b) => reportState(b.slug).ageDays - reportState(a.slug).ageDays || sortBy(a, b));
  const t2 = candidates[p].filter((r) => reportState(r.slug).tier === 2).sort(sortBy);
  const ordered = [];
  for (let i0 = 0, i1 = 0; i0 < t0.length || i1 < t1.length; ) {
    if (i0 < t0.length) ordered.push(t0[i0++]);
    if (i0 < t0.length) ordered.push(t0[i0++]);
    if (i1 < t1.length) ordered.push(t1[i1++]);
  }
  ordered.push(...t2);
  for (const row of ordered) {
    if (picked.length >= SHORTLIST[p] || scanned >= scanCap) break;
    scanned++;
    const g3 = gate3Rejects.get(row.slug);
    if (g3 && g3.fresh) {
      row.skip = `闸门3：${g3.reason}`;
      gate3Rejected[p].push(row);
      continue;
    }
    const sv = serpVerdictsEarly.get(row.slug);
    /* 新口径（2026-11-17 v2）：官方 wiki 直接硬否决；有老/新拆分时按
       老站 1 + 新站合并 1 计，旧口径条目沿用 p。 */
    const svP = sv && (sv.old !== undefined || sv.new !== undefined)
      ? (sv.old ?? 0) + Math.min(sv.new ?? 0, 1)
      : sv?.p;
    if (sv && sv.fresh && (sv.official || svP >= P_LIMIT)) {
      const label = sv.official ? '官方 wiki，硬否决' : `SERP P=${svP} ≥ ${P_LIMIT}`;
      row.skip = `闸门2：${label}（${sv.note}）`;
      row.P_serp = sv.official ? null : svP;
      row.serpNote = sv.note;
      row.serpCheckedAt = sv.checkedAt;
      row.P_eff = sv.official ? 99 : svP;
      row.gate2 = sv.official ? '官方 wiki，硬否决' : `P_eff=${svP} ≥ ${P_LIMIT}（探测 — / SERP ${svP}）`;
      serpPreRejected[p].push(row);
      continue;
    }
    const why = typeGate(row);
    if (why) {
      row.skip = why;
      typeRejected[p].push(row);
      continue;
    }
    /* 品类配额只在 appdetails 拿到 genres 时生效。取不到 ≠ 同品类 ——
       若把 null 当同一个键，store 一断线（本机常见）全池都是 '—'，
       前 2 个进 picked、其余全 deferred，循环会一路扫完 2,537 个候选的 appdetails。 */
    const g = row.detail?.genres?.[0];
    if (g && (genreCount[g] ?? 0) >= GENRE_CAP) {
      deferred.push(row);
      continue;
    }
    if (g) genreCount[g] = (genreCount[g] ?? 0) + 1;
    picked.push(row);
  }
  /* 品类配额让出来的空位按原排序补回（不丢候选，只是排后面） */
  for (const row of deferred) {
    if (picked.length >= SHORTLIST[p]) break;
    picked.push(row);
  }
  shortlist[p] = picked;
  if (typeRejected[p].length) {
    log(`  池 ${p} 类型闸拦掉 ${typeRejected[p].length} 个（例：${typeRejected[p][0].name} — ${typeRejected[p][0].skip}）`);
  }
}
{
  const g3 = [...gate3Rejected.A, ...gate3Rejected.B, ...gate3Rejected.C];
  if (g3.length) {
    log(
      `  闸门3（撞名/可写性）排除 ${g3.length} 个：${g3.map((r) => r.name).join(' / ')}` +
        `（TTL ${SERP_TTL_DAYS} 天；放回用 --unreject3 <slug>）`,
    );
  }
  const pre = [...serpPreRejected.A, ...serpPreRejected.B, ...serpPreRejected.C];
  if (pre.length) {
    log(
      `  闸门2（SERP 结论，采词前生效）排除 ${pre.length} 个：${pre.map((r) => r.name).join(' / ')}` +
        `（TTL ${SERP_TTL_DAYS} 天；已落盘的不再占采词名额，名额让给更深候选）`,
    );
  }
}

/* ①c 竞争预探测（2026-11-17 加）：在花采词预算之前探，`P ≥ 3` 的直接不进采词队列。
   与 ① 的 SERP 落盘排除互补 —— 那条只覆盖「已经人工复核过」的 slug，新出现的候选没人判过，
   而域名探测是免费的（3 个域名，sitemap + HEAD），采词是 34 次请求。
   2026-11-17 实测：20 个采词名额里 6 个给了探测就是 P=3 的候选（Tyr / Sandustry / OpenFront /
   Breathedge 2 / Phantom Blade Zero / CoD MW4），采完才发现，预算已经花了。 */
const probePreRejected = { A: [], B: [], C: [] };
if (DO_HARVEST && DO_PROBE) {
  const all = ['A', 'B', 'C'].flatMap((p) => shortlist[p]);
  log(`\n▶ 采词前竞争预探测 ${all.length} 个（${PROBE_DOMAINS('{slug}').join(' / ')}）`);
  for (const p of ['A', 'B', 'C']) {
    const kept = [];
    for (const row of shortlist[p]) {
      probe(row);
      if (row.P >= P_LIMIT) {
        row.skip = `闸门2：探测 P=${row.P} ≥ ${P_LIMIT}`;
        row.P_eff = row.P;
        row.decision = 'probeReject';
        probePreRejected[p].push(row);
        continue;
      }
      kept.push(row);
    }
    shortlist[p] = kept;
  }
  const pre = [...probePreRejected.A, ...probePreRejected.B, ...probePreRejected.C];
  log(
    pre.length
      ? `  探测命中 P≥${P_LIMIT}，剔除 ${pre.length} 个：${pre.map((r) => `${r.name}(P=${r.P})`).join(' / ')}`
      : `  探测全部 P<${P_LIMIT}，无剔除`,
  );
}

/* 采词预算 A/B/C 固定配额，某池不够时把余量让给后面的池。
   2026-11-26 加轮转闸：最近 ROTATE_DAYS 天测过的候选不占名额（tier 2），名额顺势落到
   更深的候选上。--force-harvest 时忽略轮转，全部重采（改品类/种子表后仍按老口径）。 */
const eligibleForHarvest = (p) =>
  shortlist[p].filter((row) => FORCE_HARVEST || reportState(row.slug).ageDays >= ROTATE_DAYS);
const harvestQueue = [];
let budgetLeft = MAX_HARVEST;
for (const [p, cap] of [['A', MAX_A], ['B', MAX_B], ['C', MAX_C]]) {
  const eligible = eligibleForHarvest(p);
  const take = Math.min(cap, eligible.length, budgetLeft);
  harvestQueue.push(...eligible.slice(0, take));
  budgetLeft -= take;
}
/* 还有余量（某池没货）→ 补满。顺序 B → C → A（2026-11-17 改，原为 A→B→C）：
   A 池是唯一「采词前就知道必然没词」的池（未发售游戏 Suggest 里没有后缀词），
   按 A 先补位等于把余量又塞回空转的池子。2026-11-17 实测 A 池 8 个采词全部 ≤42 词、
   其中 6 个是 0~1 词，而当天 B/C 池还有 1,300+ 个过预筛候选没排上。 */
if (budgetLeft > 0) {
  for (const p of ['B', 'C', 'A']) {
    if (!budgetLeft) break;
    const rest = eligibleForHarvest(p).filter((r) => !harvestQueue.includes(r));
    const take = Math.min(budgetLeft, rest.length);
    harvestQueue.push(...rest.slice(0, take));
    budgetLeft -= take;
  }
}
/* 轮转口径必须在采词前快照：采完报告就是「今天」，tier 会从 0/1 变成 2，
   采完再算会得到 first=0 / stale=0（2026-11-26 首次验证时踩到）。 */
const rotationStats = {
  days: ROTATE_DAYS,
  first: harvestQueue.filter((r) => reportState(r.slug).tier === 0).length,
  stale: harvestQueue.filter((r) => reportState(r.slug).tier === 1).length,
  skipped: ['A', 'B', 'C'].reduce((n, p) => n + shortlist[p].length - eligibleForHarvest(p).length, 0),
};
log(
  `  采词队列 ${harvestQueue.length} 个（配额 A ${MAX_A} / B ${MAX_B} / C ${MAX_C}；` +
    `首次 ${rotationStats.first} / 过期重采 ${rotationStats.stale} / ${ROTATE_DAYS} 天内已采跳过 ${rotationStats.skipped}）` +
    `：${['A', 'B', 'C'].map((p) => `${p} ${harvestQueue.filter((r) => r.pool === p).length}`).join(' ')}`,
);

/* ─── ③ 采词 + 闸门 1 ──────────────────────────────────────────────────── */

function parseReport(slug) {
  const file = path.join(ROOT, 'keyword-results', `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, 'utf8');
  const head = text.split('\n').find((l) => l.includes('有效词条数')) || '';
  const valid = Number((head.match(/有效词条数:\s*(\d+)/) || [])[1] || NaN);
  const independent = Number((head.match(/独立词数:\s*(\d+)/) || [])[1] || NaN);
  const collectedAt = (head.match(/采集日期:\s*(\d{4}-\d{2}-\d{2})/) || [])[1] || null;
  const genre = (text.match(/品类:\s*([a-z]+)/) || [])[1] || null;
  const cats = {};
  for (const m of text.matchAll(/^### (.+?)（(\d+)）$/gm)) cats[m[1]] = Number(m[2]);
  let guide = 0;
  let info = 0;
  for (const [k, v] of Object.entries(cats)) {
    if (GUIDE_CATS.test(k)) guide += v;
    else if (INFO_CATS.test(k)) info += v;
  }
  const total = Object.values(cats).reduce((a, b) => a + b, 0) || 0;
  return { file, valid, independent, collectedAt, genre, cats, guide, info, total };
}

/* ─── 品类判定（2026-11-12 重写）──────────────────────────────────────────────
   Steam 标签 id 取自 `https://api.steampowered.com/IStoreService/GetTagList/v1/?language=english&hl=english`
   （2026-11-12 现取，version_hash 711684454）。旧写法 `tags.includes(21) ? 'survival'` 是**错的**：
   21 = Adventure，Survival 是 1662 —— 所有冒险游戏被采成 survival 种子；同时完全没有 shooter /
   roguelite 通道，射击类一律落到 default（default 没有 mods / weapons / maps / settings，
   2026-11-12 GROUND BRANCH 实测四类需求整块不可见）。MUST 用下面这张表判品类，
   MUST NOT 再加 `includes(<猜的 id>)`；改表先现取一次 GetTagList 核对名字。 */
const GENRE_TAGS = {
  shooter: [1774, 1663, 3814, 353880, 1199779, 1023537, 620519], // Shooter / FPS / Third-Person Shooter / Looter / Extraction / Boomer / Hero Shooter
  roguelite: [1716, 3959, 42804, 1091588, 1084988], // Roguelike / Roguelite / Action Roguelike / Roguelike Deckbuilder / Auto Battler
  survival: [1662, 1100689], // Survival / Open World Survival Craft
  sim: [599], // Simulation
  rpg: [122], // RPG
  coop: [3843, 3841], // Online Co-Op / Local Co-Op（1685 Co-op 太宽，会吃掉 RPG/动作，不放）
};
const GENRE_ORDER = ['shooter', 'roguelite', 'survival', 'sim', 'rpg', 'coop'];

function genreOf(row) {
  const has = (ids) => ids.some((id) => row.tags.includes(id));
  // 射击 + RPG 双标签（Borderlands 类）按 RPG 采：这类需求在 classes / boss / tier list，不在 maps / settings
  if (has(GENRE_TAGS.shooter) && !has(GENRE_TAGS.rpg)) return 'shooter';
  for (const g of GENRE_ORDER.slice(1)) if (has(GENRE_TAGS[g])) return g;
  return 'default';
}

function harvest(row) {
  const genre = genreOf(row);
  try {
    execFileSync(
      process.execPath,
      [path.join(ROOT, 'scripts/harvest-keywords.mjs'), '--game', row.name, '--slug', row.slug, '--genre', genre, '--write'],
      { encoding: 'utf8', stdio: 'pipe', timeout: 300000 },
    );
    return { ok: true, genre };
  } catch (e) {
    // stderr 才有 harvest-keywords 的失败原因（退出码 3 = 整轮请求全失败），message 只有 "Command failed"
    const detail = String(e.stderr || e.message || e).trim().split('\n').filter(Boolean).at(-1) || String(e);
    return { ok: false, genre, error: detail };
  }
}

const gate1 = [];
const harvested = []; // 所有拿到报告的候选（含没过闸的），供「差一点」出证据
if (DO_HARVEST) {
  log(`\n▶ 采词队列 ${harvestQueue.length} 个（上限 --max-harvest ${MAX_HARVEST}）`);
  for (const row of harvestQueue) {
    // 失败产物（整轮请求失败、报告头 0 词）当「没采过」处理，否则会被判成「需求不足」
    const existing = reportState(row.slug).rep;
    row.harvestTier = reportState(row.slug).tier;
    const wantGenre = genreOf(row);
    // 品类改判也算「不新鲜」：报告里记的品类 ≠ 今天这张表判出来的，说明种子集变了，必须重采
    // （2026-11-12 加。不做这一步的话，修好品类映射后当天已有报告会被 `fresh` 跳过，修复不生效）
    const genreDrift = Boolean(existing && existing.collectedAt === TODAY_ISO && existing.genre && existing.genre !== wantGenre);
    const fresh = existing && existing.collectedAt === TODAY_ISO && !FORCE_HARVEST && !genreDrift;
    if (!fresh) {
      if (genreDrift) log(`  · ${row.name}：品类由 ${existing.genre} 改判 ${wantGenre}，今天重采`);
      else if (existing) log(`  · ${row.name}：已有 ${existing.collectedAt || '历史'} 报告，今天重采（窗口滚动 = 天然复采）`);
      const r = harvest(row);
      if (!r.ok) {
        log(`  ✗ ${row.name} 采词失败：${r.error}`);
        row.harvestError = r.error;
        /* 采词失败 ≠ 没需求（2026-11-26 加）。原来这里只记 harvestError、不写 gate1，
           近失误列表就把它当成「三闸已过、排序靠后」，与事实相反。
           daily-scan 必须写「不可判定」，MUST NOT 当 0 词判死。 */
        row.gate1 = `不可判定（采词失败：${r.error}）`;
        harvested.push(row);
        continue;
      }
      log(`    ${row.name}：genre=${r.genre}`);
    }
    const rep = parseReport(row.slug);
    REPORT_STATE_CACHE.delete(row.slug); // 刚写过，缓存里的旧状态作废
    if (!rep) {
      log(`  ✗ ${row.name} 采词后找不到报告`);
      row.gate1 = '不可判定（采词后没有报告）';
      harvested.push(row);
      continue;
    }
    row.report = rep;
    row.words = rep.independent;
    row.guideWords = rep.guide;
    row.guideShare = rep.total ? Math.round((rep.guide / rep.total) * 1000) / 10 : 0;
    // 分池门槛：A 池（发售前）Suggest 还没饱和，用较低门槛；B/C 用常规门槛
    const needWords = row.pool === 'A' ? PRE_MIN_WORDS : MIN_WORDS;
    const needGuide = row.pool === 'A' ? PRE_MIN_GUIDE_WORDS : MIN_GUIDE_WORDS;
    const passWords = rep.independent >= needWords;
    const passGuide = rep.guide >= needGuide;
    row.gate1 = row.harvestError
      ? `不可判定（采词失败：${row.harvestError}）`
      : passWords && passGuide
        ? 'PASS'
        /* A 池在发售前采到 0 词是必然的（Suggest 里还没有 codes/tier list 这些后缀），
           2026-11-20 起记「观察」而不是「未过闸」—— 它不该在统计里冒充一次失败，
           也不该因为「词不足」被排除出第二天的窗口（窗口每天滚动，本来就会重扫）。 */
        : row.pool === 'A' && rep.independent === 0
          ? '发售前无后缀词（观察，不判死）'
          : !passWords
            ? `词不足 ${rep.independent}<${needWords}`
            : `攻略型词 ${rep.guide}<${needGuide}`;
    log(
      `  ${row.gate1 === 'PASS' ? '✓' : '✗'} [${row.pool}] ${row.name}：独立词 ${rep.independent}｜攻略型 ${rep.guide}（${row.guideShare}%）｜${row.gate1}`,
    );
    harvested.push(row);
    if (row.gate1 === 'PASS') gate1.push(row);
  }
} else {
  log('\n（未加 --harvest：只做 ①②，不采词）');
}

/* ─── ③b 历史已过闸候选顺延（2026-11-26 加）────────────────────────────────
   建站队列原来只取「当天采到词且过闸 1」的 20 个，历史报告一律不看。失效模式：
   Noble Fates（74/29）、Loftia（182/15）在 2026-11-13 就三闸全过、P=0，只因当天排第 6/7 没建，
   之后再也进不了短名单 —— 报告还在、窗口还在，但队列永远看不到它。
   这里把「当前三池窗口内 + 报告通过本池闸 1 + 报告 ≤ HISTORICAL_MAX_AGE 天 +
   没被闸门 2（SERP 落盘结论）/闸门 3（撞名）排除」的候选并进来，和当天采词的候选一起
   过 ④ 竞争探测与 ⑤ 产能闸。MUST NOT 绕过任何闸门：闸 2 仍然跑，闸 3 仍然要先人工扫词表。
   报告太老的（> HISTORICAL_MAX_AGE）不直接用 —— 它们会走 tier 1 重采，不接受过期数据建站。 */
const historical = [];
if (DO_HARVEST) {
  const inQueue = new Set(harvestQueue.map((r) => r.slug));
  for (const p of ['A', 'B', 'C']) {
    const needWords = p === 'A' ? PRE_MIN_WORDS : MIN_WORDS;
    const needGuide = p === 'A' ? PRE_MIN_GUIDE_WORDS : MIN_GUIDE_WORDS;
    for (const row of candidates[p]) {
      if (inQueue.has(row.slug)) continue;
      const st = reportState(row.slug);
      if (!st.rep || st.ageDays > HISTORICAL_MAX_AGE) continue;
      // 品类改判过（报告是用旧种子集采的）→ 不用，等轮转重采，避免按错的种子建站
      if (st.rep.genre && st.rep.genre !== genreOf(row)) continue;
      if (st.rep.independent < needWords || st.rep.guide < needGuide) continue;
      const g3 = gate3Rejects.get(row.slug);
      if (g3 && g3.fresh) continue;
      const sv = serpVerdictsEarly.get(row.slug);
      const svP = sv && (sv.old !== undefined || sv.new !== undefined) ? (sv.old ?? 0) + Math.min(sv.new ?? 0, 1) : sv?.p;
      if (sv && sv.fresh && (sv.official || svP >= P_LIMIT)) continue;
      const why = typeGate(row);
      if (why) continue;
      row.report = st.rep;
      row.words = st.rep.independent;
      row.guideWords = st.rep.guide;
      row.guideShare = st.rep.total ? Math.round((st.rep.guide / st.rep.total) * 1000) / 10 : 0;
      row.gate1 = 'PASS';
      row.historical = true;
      row.reportAgeDays = st.ageDays;
      historical.push(row);
    }
  }
}
historical.sort((a, b) => b.guideWords - a.guideWords || b.words - a.words);
if (historical.length > HISTORICAL_CAP) historical.length = HISTORICAL_CAP;
if (historical.length) {
  log(
    `\n▶ 历史已过闸顺延 ${historical.length} 个（窗口内 + 报告 ≤ ${HISTORICAL_MAX_AGE} 天 + 未被闸门2/3 排除）：` +
      historical.map((r) => `${r.name}(${r.guideWords}/${r.words}@${r.reportAgeDays}d)`).join(' / '),
  );
}

/* ─── ④ 竞争探测（域名实测）──────────────────────────────────────────────
   注意：这三个是「函数声明」不是 const 箭头 —— ①c 的采词前预探测在文件更靠前处调用它们，
   const 会踩 TDZ（`Cannot access before initialization`，node --check 查不出来）。 */

function PROBE_DOMAINS(slug) {
  return [`${slug}.wiki`, `${slug}.wiki.gg`, `${slug}wiki.com`];
}

function countLocs(b) {
  return (b.match(/<loc>/g) || []).length;
}

/* 2026-11-11 实测：zedzone.wiki 用 Astro 默认的 /sitemap-index.xml → /sitemap-0.xml（50 条 URL），
   只试 /sitemap.xml 得 404 就把一个厚站记成了「薄/无站」。所以按常见路径依次试，并展开 sitemap 索引。 */
function probeSitemap(domain) {
  const paths = ['/sitemap.xml', '/sitemap-index.xml', '/sitemap_index.xml', '/sitemap-0.xml', '/sitemap-pages.xml'];
  for (const p of paths) {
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

function isOldSite(result) {
  // 域名读不到时只有 sitemap 规模能判老站；读得到就两条任一满足。
  return (result.ageDays !== null && result.ageDays >= OLD_MIN_AGE_DAYS) || result.urls >= OLD_MIN_URLS;
}

function probe(row) {
  const results = PROBE_DOMAINS(row.slug).map((domain) => {
    const found = probeDomain(domain);
    if (found.status !== '200') return found;
    return { ...found, ageDays: domainAgeDays(domain, { cacheFile: WHOIS_CACHE }) };
  });
  const live = results.filter((r) => r.verdict === '厚' || r.verdict === '薄');
  const oldSites = live.filter(isOldSite);
  const newSites = live.filter((r) => !isOldSite(r));

  const pOld = oldSites.reduce((sum, r) => sum + (r.verdict === '厚' ? 1 : 0.5), 0);
  const pNew = newSites.length > 0 ? 1 : 0;

  row.probe = results;
  row.P_old = Number(pOld.toFixed(2));
  row.P_new = pNew;
  row.P = Number((pOld + pNew).toFixed(2));
  row.gate2 = row.P >= P_LIMIT ? `P=${row.P} ≥ ${P_LIMIT}` : 'PASS';

  // 同批密度：域名注册日落在发行日 ±14 天内 → 「发行周开站潮」。只标记，不单独否决。
  if (row.releaseDate && newSites.length > 0) {
    const release = Date.parse(row.releaseDate);
    if (!Number.isNaN(release)) {
      const cohort = newSites.filter((r) => {
        if (r.ageDays === null) return false;
        const registered = Date.now() - r.ageDays * 86_400_000;
        return Math.abs(registered - release) <= COHORT_WINDOW_DAYS * 86_400_000;
      });
      row.cohortSites = cohort.length;
      row.cohort = cohort.length >= 3;
    }
  }
}

const pool = DO_HARVEST
  ? [...gate1, ...historical]
  : [...candidates.A, ...candidates.B, ...candidates.C].sort((a, b) => b.reviews - a.reviews || b.ageDays - a.ageDays);
if (DO_PROBE) {
  log(`\n▶ 竞争探测 ${pool.length} 个（${PROBE_DOMAINS('{slug}').join(' / ')}）`);
  for (const row of pool) {
    /* 采词前已经探过的（①c）不再重探：一次探测 3 个域名，重复等于白花时间。
       历史顺延的候选在这里第一次探测，probe() 会自己写 gate2（P ≥ 3 即排除）。 */
    if (!row.probe) probe(row);
    const hit = row.probe.filter((p) => p.verdict === '厚' || p.verdict === '薄').map((p) => `${p.domain}:${p.urls || 0}${p.ageDays === null || p.ageDays === undefined ? '?' : `@${p.ageDays}d`}`).join(' ') || '无站';
    const cohort = row.cohort ? `｜红海同批 ${row.cohortSites} 站` : '';
    log(`  ${row.gate2 === 'PASS' ? '✓' : '✗'} [${row.pool}] ${row.name}：P=${row.P}（老 ${row.P_old ?? 0} / 新 ${row.P_new ?? 0}）｜${hit}${cohort}`);
  }
} else if (DO_HARVEST) {
  log('\n（未加 --probe：跳过竞争探测，P 记 不可判定）');
}

/* ─── ④b 回写闸门 2 的 SERP 结论（2026-11-16 加）─────────────────────────────
   历史：2026-11-14 21:00 ~ 11-16 04:00 连续 4 轮队列逐字相同、0 产出 ——
   前 5 名全是厚竞争大作，每轮被 SERP 划掉且不补位，结论又没落盘。
   现在把 `logs/serp-verdicts.json` 里的结论合并进来：
   `P_eff = max(P_探测, P_SERP)`，`P_eff ≥ 3` 的候选不进队列，名额顺延。 */
const serpVerdicts = loadVerdicts();
let serpApplied = 0;
let serpBlocked = 0;
for (const row of pool) {
  const v = serpVerdicts.get(row.slug);
  if (!v || !v.fresh) continue;
  serpApplied++;
  row.serpNote = v.note;
  row.serpCheckedAt = v.checkedAt;

  // 官方 / 发行商 wiki：硬否决（2026-11-17 加）。Sandustry 就是被 Hooded Horse 的
  // 官方维基压死的 —— 这种词再怎么算 P 都不该做。
  if (v.official) {
    row.P_serp = v.p ?? null;
    row.P_eff = 99;
    row.gate2 = '官方 wiki，硬否决';
    serpBlocked++;
    continue;
  }

  // 有老/新拆分的结论按新口径算：老站 1，全部新站合并最多 1。
  const pSerp = Number.isFinite(v.old) || Number.isFinite(v.new)
    ? Number(((v.old ?? 0) + Math.min(v.new ?? 0, 1)).toFixed(2))
    : v.p;
  row.P_serp = pSerp;
  if (v.old !== undefined || v.new !== undefined) {
    row.P_serpRaw = v.p;
    row.serpSites = { old: v.old ?? 0, new: v.new ?? 0 };
    // 同批密度：SERP 确认的新站也计入标记（探测只看 3 个域名模板，看不见 SERP 里的站）
    if (v.cohort || (v.new ?? 0) >= 3) {
      row.cohort = true;
      row.cohortSites = v.new ?? 0;
    }
  }
  const pe = Number(Math.max(row.P ?? 0, pSerp ?? 0).toFixed(2));
  row.P_eff = pe;
  if (pe >= P_LIMIT) {
    row.gate2 = `P_eff=${pe} ≥ ${P_LIMIT}（探测 ${row.P ?? '—'} / SERP ${pSerp}）`;
    serpBlocked++;
  }
}
if (serpApplied) {
  log(
    `\n▶ SERP 结论回写：生效 ${serpApplied} 条，其中 ${serpBlocked} 条 P_eff ≥ ${P_LIMIT} 已排除（TTL ${SERP_TTL_DAYS} 天）`,
  );
}

/* ─── ⑤ 产能闸：排序取前 N ─────────────────────────────────────────────── */
/* 排序键 2026-11-11 改：攻略型词绝对数第一。
   旧键是独立词总数 → 评测数，实测选出的是「人多但没攻略需求」的游戏（ROB RUN 8,595 评测 / 攻略型词 2）。 */
const rank = (a, b) => {
  const ag = a.guideWords ?? -1;
  const bg = b.guideWords ?? -1;
  if (bg !== ag) return bg - ag;
  const aw = a.words ?? -1;
  const bw = b.words ?? -1;
  if (bw !== aw) return bw - aw;
  if (b.reviews !== a.reviews) return b.reviews - a.reviews;
  const ap = a.P ?? 99;
  const bp = b.P ?? 99;
  if (ap !== bp) return ap - bp;
  return (a.ageDays ?? 999) - (b.ageDays ?? 999);
};

const buildable = pool.filter((r) => (!r.gate1 || r.gate1 === 'PASS') && (!r.gate2 || r.gate2 === 'PASS')).sort(rank);
const queue = buildable.slice(0, TOP);

/* ─── 生命周期信号：只对建站队列算（2026-12-01 加）────────────────────────
   代价 = 每个候选 1 次 News 请求（appdetails 已在上游缓存）。取不到不阻断队列。 */
if (LIFECYCLE && queue.length) {
  log('\n▶ 生命周期信号（STRATEGY-生命周期与止损 §4.2）');
  for (const r of queue) {
    const lc = lifecycleSignals(r);
    log(
      `  · ${r.name}：${lc.verdict}｜绿灯 ${lc.green.length ? lc.green.join('、') : '—'}｜红灯 ${
        lc.red.length ? lc.red.join('、') : '—'
      }｜未核 ${lc.unchecked.length} 项`,
    );
  }
}
/* 采词前被 SERP 结论排除的候选也要出现在「差一点」里：它们是「有需求、有攻略型词、
   但竞争已判死」的证据，MUST NOT 因为不占采词名额就从报告里消失（消失 = 下轮无法复核）。 */
const serpPreRejectedAll = [...serpPreRejected.A, ...serpPreRejected.B, ...serpPreRejected.C];
const nearMissPool = DO_HARVEST ? [...harvested, ...historical, ...serpPreRejectedAll] : pool;

/* ─── 原始表落盘（--dump-rows，2026-11-17 加）────────────────────────────────
   stage 从后往前判：queue（进建站队列）> harvested（占过采词名额）> shortlist（进短名单）
   > 预筛阶段的 decision（built / noDate / outOfWindow / tooFewReviews）。
   这样「一行为什么没建成」在文件里一眼能看到，不用再从 count 反推。 */
if (DUMP_ROWS) {
  const harvestSet = new Set(harvestQueue);
  const shortlistSet = new Set([...shortlist.A, ...shortlist.B, ...shortlist.C]);
  const queueSet = new Set(queue);
  const lines = funnelRows.map((r) => {
    const stage = queueSet.has(r)
      ? 'queue'
      : harvestSet.has(r)
        ? 'harvested'
        : shortlistSet.has(r)
          ? 'shortlist'
          : (r.decision ?? 'unknown');
    return JSON.stringify({
      stage,
      pool: r.pool,
      appid: r.appid,
      name: r.name,
      slug: r.slug,
      releaseDate: r.releaseDate ?? null,
      ageDays: r.ageDays ?? null,
      daysToRelease: r.daysToRelease ?? null,
      reviews: r.reviews ?? null,
      eaState: r.eaState ?? null,
      skip: r.skip ?? null,
      words: r.words ?? null,
      guideWords: r.guideWords ?? null,
      gate1: r.gate1 ?? null,
      gate2: r.gate2 ?? null,
      P: r.P ?? null,
      P_eff: r.P_eff ?? r.P ?? null,
      probe: r.probe ?? null,
    });
  });
  const dumpPath = DUMP_ROWS_ARG
    ? path.resolve(DUMP_ROWS_ARG)
    : path.join(ROOT, 'logs', `daily-scan-${TODAY_ISO}.rows.jsonl`);
  fs.mkdirSync(path.dirname(dumpPath), { recursive: true });
  fs.writeFileSync(dumpPath, lines.length ? `${lines.join('\n')}\n` : '');
  log(`  原始表：${path.relative(ROOT, dumpPath)}（${funnelRows.length} 行）`);
}

/* ─── 输出 ─────────────────────────────────────────────────────────────── */

/* 2026-11-12 加：三池首屏全失败时，脚本原来仍会写「今日 0 个合格」，把
   「出口网断了、什么都没看见」说成「看过了，没有」。两者对下游完全相反 ——
   前者该记不可判定、隔一会儿重跑，后者才是真的今天没有。所以先算这个标志。 */
const poolsUnavailable = ['A', 'B', 'C'].filter((p) =>
  String(pageInfo[p].stopped || '').startsWith('首屏失败'),
);
const ALL_POOLS_UNAVAILABLE = poolsUnavailable.length === 3;

const payload = {
  scannedAt: new Date().toISOString(),
  unavailable: ALL_POOLS_UNAVAILABLE,
  unavailableReason: ALL_POOLS_UNAVAILABLE
    ? `三池首屏全部拉取失败（${poolsUnavailable
        .map((p) => `${p}: ${pageInfo[p].stopped}`)
        .join('；')}）——记不可判定，MUST NOT 当 0 候选`
    : null,
  window: {
    A: { min: PRE_MIN, max: PRE_MAX, since: preMinISO, until: preMaxISO },
    B: { minAge: EA_MIN_AGE, maxAge: EA_MAX_AGE, since: cutB },
    C: { days: C_DAYS, since: cutISO },
  },
  filters: {
    minReviews: MIN_REVIEWS,
    eaMinReviews: EA_MIN_REVIEWS,
    minWords: MIN_WORDS,
    minGuideWords: MIN_GUIDE_WORDS,
    preMinWords: PRE_MIN_WORDS,
    preMinGuideWords: PRE_MIN_GUIDE_WORDS,
    pLimit: P_LIMIT,
  },
  counts: {
    fetched: seen.size,
    pools: { A: candidates.A.length, B: candidates.B.length, C: candidates.C.length },
    typeRejected: { A: typeRejected.A.length, B: typeRejected.B.length, C: typeRejected.C.length },
    // 闸门3（撞名/可写性）：只在 logs/gate3-rejects.json 落盘的候选才算；未落盘 = 0
    gate3Rejected: {
      A: gate3Rejected.A.length,
      B: gate3Rejected.B.length,
      C: gate3Rejected.C.length,
      ttlDays: SERP_TTL_DAYS,
      slugs: [...gate3Rejected.A, ...gate3Rejected.B, ...gate3Rejected.C].map((r) => r.slug),
    },
    skipped: skipCount,
    harvested: DO_HARVEST ? harvestQueue.length : 0,
    // 采词轮转口径（2026-11-26 加）：入队时快照，MUST NOT 在采词后重算（那时都已变成 tier 2）
    rotation: DO_HARVEST
      ? { days: rotationStats.days, first: rotationStats.first, stale: rotationStats.stale, skipped: rotationStats.skipped }
      : { days: ROTATE_DAYS, first: null, stale: null, skipped: null },
    // 历史已过闸顺延（2026-11-26 加）：不占采词名额，只进 pool 一起过闸门 2 / 产能闸
    historical: DO_HARVEST ? historical.length : null,
    gate1Pass: DO_HARVEST ? gate1.length + historical.length : null,
    buildable: DO_PROBE ? buildable.length : null,
    // 闸门 2 的 SERP 回写（logs/serp-verdicts.json）：applied = 生效条数，blocked = 因此被排除的
    serp: { applied: serpApplied, blocked: serpBlocked, ttlDays: SERP_TTL_DAYS },
    // 采词前就被 SERP 结论排除的（2026-11-17 加）：不占采词名额，但仍出现在「差一点」
    serpPreRejected: {
      A: serpPreRejected.A.length,
      B: serpPreRejected.B.length,
      C: serpPreRejected.C.length,
      ttlDays: SERP_TTL_DAYS,
      slugs: serpPreRejectedAll.map((r) => r.slug),
    },
    // B 池构成：在营 EA 才是这个池存在的理由；exited = EA 转正，已在前置闸剔除
    eaState: { ...eaStateStat },
  },
  buildQueue: queue.map((r) => ({
    name: r.name,
    appid: r.appid,
    slug: r.slug,
    pool: r.pool,
    eaState: r.eaState ?? null,
    releaseDate: r.releaseDate,
    ageDays: r.ageDays,
    daysToRelease: r.daysToRelease,
    reviews: r.reviews,
    words: r.words ?? null,
    guideWords: r.guideWords ?? null,
    guideShare: r.guideShare ?? null,
    P: r.P ?? null,
    P_eff: r.P_eff ?? r.P ?? null,
    serp: r.P_serp != null ? { p: r.P_serp, checkedAt: r.serpCheckedAt, note: r.serpNote } : null,
    probe: r.probe || null,
    source: r.source,
    lifecycle: r.lifecycle
      ? {
          verdict: r.lifecycle.verdict,
          green: r.lifecycle.green,
          red: r.lifecycle.red,
          unchecked: r.lifecycle.unchecked,
          newsDays: r.lifecycle.newsDays,
          dlc: r.lifecycle.dlc,
          multiplayer: r.lifecycle.multiplayer,
          workshop: r.lifecycle.workshop,
        }
      : null,
    detail: r.detail
      ? {
          genres: r.detail.genres,
          movies: r.detail.movies,
          shots: r.detail.shots,
          developers: r.detail.developers,
          publishers: r.detail.publishers,
        }
      : null,
  })),
  nearMiss: nearMissPool
    .filter((r) => !queue.includes(r))
    .sort(rank)
    .slice(0, 10)
    .map((r) => ({
      name: r.name,
      slug: r.slug,
      eaState: r.eaState ?? null,
      reviews: r.reviews,
      words: r.words ?? null,
      guideWords: r.guideWords ?? null,
      guideShare: r.guideShare ?? null,
      P: r.P ?? null,
      P_eff: r.P_eff ?? r.P ?? null,
      serp: r.P_serp != null ? { p: r.P_serp, checkedAt: r.serpCheckedAt, note: r.serpNote } : null,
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
    log(
      ALL_POOLS_UNAVAILABLE
        ? `  ⚠️ 今日不可判定：三池首屏全部拉取失败（${poolsUnavailable.join(' / ')}）——不是「今天没有」，是没看见。MUST 稍后重跑。`
        : DO_HARVEST
          ? '  今日 0 个合格（不是漏做，是三闸全过的没有）'
          : '  未跑采词（加 --harvest --probe 才出可建清单）',
    );
  } else {
    log('  # | 池 | EA | 游戏 | 发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P | 生命周期');
    queue.forEach((r, i) =>
      log(
        `  ${i + 1} | ${r.pool} | ${r.eaState || '—'} | ${r.name} | ${r.releaseDate}（${
          r.pool === 'A' ? `T${r.daysToRelease >= 0 ? '+' : ''}${r.daysToRelease}` : `D+${r.ageDays}`
        }） | ${r.reviews} | ${r.words ?? '—'} | ${r.guideWords ?? '—'} | ${r.guideShare ?? '—'}% | ${r.P_eff ?? r.P ?? '—'} | ${
          r.lifecycle?.verdict ?? '未核'
        }`,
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
  const base = path.join(ROOT, 'logs', `daily-scan-${TODAY_ISO}`);
  fs.mkdirSync(path.dirname(base), { recursive: true }); // logs/ 被清理过也能写
  fs.writeFileSync(`${base}.json`, JSON.stringify(payload, null, 2));
  const md = [
    `# 每日扫描 ${TODAY_ISO}`,
    '',
    `> **三池**：A 前瞻 T+${PRE_MIN}~T+${PRE_MAX}（词 ≥ ${PRE_MIN_WORDS} / 攻略型 ≥ ${PRE_MIN_GUIDE_WORDS}）｜B EA ${EA_MIN_AGE}~${EA_MAX_AGE} 天·仅限在营 EA（评测 ≥ ${EA_MIN_REVIEWS}，词 ≥ ${MIN_WORDS} / 攻略型 ≥ ${MIN_GUIDE_WORDS}）｜C 发售 最近 ${C_DAYS} 天（评测 ≥ ${MIN_REVIEWS}，同门槛）｜P < ${P_LIMIT}（探测值是下界，SERP 品牌站另算）｜产能闸 ${TOP}`,
    '',
    '## 计数',
    '',
  ];
  if (ALL_POOLS_UNAVAILABLE) {
    md.push(
      `> ⚠️ **本次扫描不可判定**：${poolsUnavailable.join(' / ')} 三个池首屏全部拉取失败，下面的计数不是「0 候选」而是「没看见」。`,
      '> 本文件 MUST NOT 被当成「今天没有可建的站」，也 MUST NOT 覆盖当天已成功的扫描记录 —— 稍后重跑。',
      '',
    );
  }
  md.push(
    '| 池 | 窗口 | 候选 | 类型闸拦 | 采词配额 |',
    '|---|---|---:|---:|---:|',
    `| A 前瞻 | T+${PRE_MIN}~T+${PRE_MAX} | ${payload.counts.pools.A} | ${payload.counts.typeRejected.A} | ${MAX_A} |`,
    `| B EA | ${EA_MIN_AGE}~${EA_MAX_AGE} 天 | ${payload.counts.pools.B} | ${payload.counts.typeRejected.B} | ${MAX_B} |`,
    `| C 发售 | 最近 ${C_DAYS} 天 | ${payload.counts.pools.C} | ${payload.counts.typeRejected.C} | ${MAX_C} |`,
    `| **合计** | 抓取 ${payload.counts.fetched} | **${payload.counts.pools.A + payload.counts.pools.B + payload.counts.pools.C}** | ${payload.counts.typeRejected.A + payload.counts.typeRejected.B + payload.counts.typeRejected.C} | **${payload.counts.harvested}** |`,
    '',
    `**B 池构成**：在营 EA ${payload.counts.eaState.inEa} ／ EA 转正 ${payload.counts.eaState.exited}（已在前置闸剔除，不计入上表 B 池数）／ 未判定 ${payload.counts.eaState.unknown}（取不到 ≠ 已转正，保留）`,
    '',
    `已采词 ${payload.counts.harvested}（首次 ${payload.counts.rotation.first ?? '—'} / 过期重采 ${payload.counts.rotation.stale ?? '—'} / ${payload.counts.rotation.days} 天内已采跳过 ${payload.counts.rotation.skipped ?? '—'}） ｜ 历史已过闸顺延 ${payload.counts.historical ?? '—'} ｜ 过闸1 ${payload.counts.gate1Pass ?? '—'} ｜ 可建 ${payload.counts.buildable ?? '—'} ｜ 已建站跳过 ${payload.counts.skipped.built}`,
    '',
    `**闸门3（撞名/可写性）排除**：${payload.counts.gate3Rejected.A + payload.counts.gate3Rejected.B + payload.counts.gate3Rejected.C} 个（有效期 ${payload.counts.gate3Rejected.ttlDays} 天，名单见 \`logs/gate3-rejects.json\`；MUST NOT 靠调 P 来排除撞名候选）`,
    '',
    `**闸门2 SERP 回写**：生效 ${payload.counts.serp.applied} 条，其中 ${payload.counts.serp.blocked} 条 \`P_eff ≥ ${P_LIMIT}\` 已排除（有效期 ${payload.counts.serp.ttlDays} 天，过期自动重判）`,
    '',
    `**闸门2 采词前排除**：${payload.counts.serpPreRejected.A + payload.counts.serpPreRejected.B + payload.counts.serpPreRejected.C} 个已落盘结论的候选不占采词名额，名额顺延给更深的候选（有效期 ${payload.counts.serpPreRejected.ttlDays} 天）`,
    '',
    '## 建站队列',
    '',
  );
  if (!queue.length) {
    md.push(
      ALL_POOLS_UNAVAILABLE
        ? '**不可判定** —— 不是「今日 0 个合格」，是三个池一个都没拉到。稍后重跑。'
        : '今日 0 个合格。',
    );
  } else {
    md.push('| # | 池 | EA 状态 | 游戏 | appid | 发售 | 距发售 | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P_eff |', '|--:|---|---|---|---:|---|--:|--:|--:|--:|--:|--:|');
    queue.forEach((r, i) =>
      md.push(
        `| ${i + 1} | ${r.pool} | ${r.eaState || '—'} | ${r.name} | ${r.appid} | ${r.releaseDate} | ${
          r.pool === 'A' ? `T${r.daysToRelease >= 0 ? '+' : ''}${r.daysToRelease}` : `D+${r.ageDays}`
        } | ${r.reviews} | ${r.words ?? '—'} | ${r.guideWords ?? '—'} | ${r.guideShare ?? '—'}% | ${r.P_eff ?? r.P ?? '—'} |`,
      ),
    );
  }
  if (queue.length && queue.some((r) => r.lifecycle)) {
    md.push(
      '',
      '## 生命周期信号',
      '',
      '规则 `docs/STRATEGY-生命周期与止损.md` §4.2：**绿灯 ≥2 → 长期候选**（首批 8 页 → D+30 扩到 15–20 页 → 之后每版本补 1–2 页）；**红灯 ≥2 → 周期候选**（6–8 页吃峰值，D+60 复核，停止扩词但不删站）。',
      '脚本只数商店页 / Steam News 能核实的字段；`未核` 项**不计票**，其中「Build/职业/卡组深度」MUST 由主 Agent 人工判后再定档。',
      '',
      '| 游戏 | 判定 | 绿灯 | 红灯 | 未核 |',
      '|---|---|---|---|---|',
    );
    for (const r of queue) {
      const lc = r.lifecycle;
      if (!lc) continue;
      md.push(
        `| ${r.name} | **${lc.verdict}** | ${lc.green.join('、') || '—'} | ${lc.red.join('、') || '—'} | ${lc.unchecked.join('、') || '—'} |`,
      );
    }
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
      '**结论 MUST 回写**（2026-11-16 起）：每复核一个候选就落盘，否则下一轮脚本还会把同样的候选排进前 5：',
      '`node scripts/serp-verdict.mjs --set <slug> --p <P值> --note "<命中的专属 hub>"`。',
      `结论有效期 ${SERP_TTL_DAYS} 天，过期自动重判；\`P_eff ≥ ${P_LIMIT}\` 的候选后续轮次不再进队列。`,
      '',
      '**名额顺延（2026-11-16 起）**：队列里被闸门 2 划掉的候选**不占产能闸名额**。',
      '按同一排序从下方「差一点」里顺延，只取 `why` 标明「三闸已过」的候选（其余是闸门 1 就不过的），',
      '逐个跑 SERP 复核，直到凑满 5 个可建或候选耗尽。MUST NOT 因此放宽任何闸门。',
      '',
      '**A 池（前瞻）MUST 额外核实**：发售日须为官方已公布的具体日期（`Coming soon` / 年份不确定的不建）；',
      '骨架先出 3–5 页，发售日前后再扩到 8 页；跳票只改发售日页，MUST NOT 改 URL。',
      '',
      '**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。',
    );
  }
  fs.writeFileSync(`${base}.md`, md.join('\n'));
  log(`\n已写入 logs/daily-scan-${TODAY_ISO}.json / .md`);
}

process.exit(0);
