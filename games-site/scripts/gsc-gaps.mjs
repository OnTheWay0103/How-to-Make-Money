#!/usr/bin/env node
/**
 * GSC 缺口词 —— 「有人搜、我们有曝光、但站内没有对应页」的词。
 *
 *   node scripts/gsc-gaps.mjs                # 读 .agent/gsc-raw.json，全部站
 *   node scripts/gsc-gaps.mjs --site aincradwiki
 *   node scripts/gsc-gaps.mjs --refresh      # 先跑 gsc-pull 再分析
 *
 * 输出：keyword-results/{slug}-gsc-gaps.md（slug = 目录名去掉结尾 wiki）
 *
 * 为什么只读 .agent/gsc-raw.json：GSC 有每分钟配额，分析脚本反复打 API 会把
 * 配额烧在「同一天内重算」上。拉数只由 gsc-pull.mjs 负责，这里纯本地计算。
 *
 * ⚠️ 报告里必须写死一句话：GSC query 只证明有人这么搜，不证明游戏里有这个东西。
 *    写页前的素材仍按双源规则走 —— 否则最容易犯的错就是照着一堆搜索词编内容。
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ledgerHostOfDir } from './lib/month-ledger.mjs';
import { coverageLevel, gameNameOf, indexSitePages, nearestPage, siteNameOf, tokensOf } from './lib/site-pages.mjs';

/**
 * 疑问虚词：只在「覆盖判定」时剔除，不进 site-pages 的公共 STOP 表。
 *
 * 为什么必须剔：`keyword-coverage` 比对的是矩阵里的短词（`aincrad codes`），
 * 而 GSC 的 query 是自然语言（`can you dual wield in echoes of aincrad`）。
 * 拿整句去比页面主题词，`can`/`you`/`will` 永远匹配不上，同一件事换个问法就会被
 * 误报成缺口 —— 2026-11-04 实测 aincrad 20 条候选里 6 条属于这种情况（30% 误报）。
 */
const FILLER = new Set([
  'can', 'you', 'your', 'i', 'will', 'would', 'does', 'do', 'did', 'have', 'has',
  'there', 'is', 'it', 'its', 'be', 'going', 'get', 'got', 'my', 'me', 'we', 'they',
  'this', 'that', 'with', 'from', 'after', 'before', 'into', 'not', 'no', 'any',
  'if', 'so', 'but', 'or',
]);

/**
 * 搜出来的「来源词」：人们把它当检索限定符用，不代表站里要有一页叫这个。
 * `expedition samurai build reddit` 的 reddit 就是这种 —— 按缺口处理会写出
 * 「… Reddit」这种页，纯凑关键词。
 */
const SOURCE_WORD = new Set(['reddit', 'youtube', 'steam', 'discord', 'twitch', 'forum']);

/** 纯数字（`night 11` 的 11）：单独出现说明不了话题，交给同句其它实词判定。 */
const isBareNumber = (t) => /^\d+$/.test(t);

const REPO = path.resolve(import.meta.dirname, '..');
const RAW_FILE = path.join(REPO, '.agent', 'gsc-raw.json');
const OUT_DIR = path.join(REPO, 'keyword-results');

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

const SITE_ARG = opt('--site');
const REFRESH = args.includes('--refresh');

/* ─── 站点清单 ──────────────────────────────────────────────────── */

function listSiteDirs() {
  return fs
    .readdirSync(REPO, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name.endsWith('wiki'))
    .map((e) => e.name)
    .sort();
}

function resolveSiteDir(arg) {
  for (const c of [arg, `${arg}wiki`]) {
    const dir = path.join(REPO, c);
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) return c;
  }
  return null;
}

const slugOf = (dir) => dir.replace(/wiki$/, '') || dir;

/* ─── 建议页型 ──────────────────────────────────────────────────── */

/**
 * 按搜索词里的意图词映射到页型。
 *
 * 2026-11-04 首跑时这张表只认 codes/tier/boss/guide/wiki，结果 aincrad 20 条候选
 * **全部**落到「待定」—— 那一列等于没写。所以补上「核心机制 / FAQ」两大类，
 * 并把疑问句兜到 FAQ：疑问句没有别的意图词时，最合适的落地页就是问答页。
 */
function suggestType(query) {
  const s = query.toLowerCase();
  if (/codes?\b|兑换码|code list/.test(s)) return 'codes';
  if (/boss|打法/.test(s)) return 'boss';
  if (/tier|强度|排名|^best |^top \d/.test(s)) return 'tier-list';
  if (/how to|beginner|tips|攻略|怎么|getting started|new player/.test(s)) return 'guide';
  if (/wiki\b/.test(s)) return 'wiki';
  if (/multiplayer|co-?op|coop|pvp|duel|team|friend|server/.test(s)) return '核心机制';
  if (/build|class|weapon|armou?r|skill|stat|gear|item|craft|mod\b|mods\b|modding/.test(s))
    return '核心机制';
  if (/level|xp\b|progression|rank|max\b|cap\b|endgame|unlock|升级/.test(s)) return '核心机制';
  if (/release|price|platform|steam|demo|system requirement|download|size|发售/.test(s)) return 'FAQ';
  // 疑问句兜底：can/is/will/what/how/does/do/are/where/when/why 开头
  if (/^(can|is|will|what|how|does|do|are|where|when|why|should|which|who)\b/.test(s)) return 'FAQ';
  return '核心机制';
}

/* ─── 报告 ──────────────────────────────────────────────────────── */

const cell = (v) => String(v).replace(/\|/g, '\\|');
const pct = (v) => `${(v * 100).toFixed(2)}%`;

function writeReport(dir, record, window) {
  const siteDir = path.join(REPO, dir);
  const host = ledgerHostOfDir(dir);
  const siteName = siteNameOf(siteDir) || dir;
  const pages = indexSitePages(siteDir);

  // 品牌词排除用「残余词」规则：把站名、**游戏官方写法**、目录名里的词从查询词里扣掉，
  // 扣完什么都不剩 = 纯品牌/导航词（`echoes of aincrad`、`aincrad wiki`），跳过；
  // 还剩内容词（`echoes of aincrad codes` 的 codes）= 可能是缺口，留下。
  // 游戏名 MUST 取自 lib/schema.ts —— 只看站名（`Aincrad Wiki`）会漏掉 `echoes`
  // 这种游戏名前半截，纯品牌词就会混进缺口清单（2026-11-04 首跑实测）。
  const gameName = gameNameOf(siteDir);
  const brandTokens = new Set([
    ...tokensOf(siteName),
    ...tokensOf(gameName),
    ...tokensOf(slugOf(dir)),
  ]);

  const rows = [];
  const sectionRows = [];
  let brandSkipped = 0;
  let coveredSkipped = 0;
  let headingSkipped = 0;

  for (const q of record.queries ?? []) {
    if (q.impressions < 10) continue; // 低于 10 次是噪声，单条曝光不构成需求
    if (q.position > 50) continue; // 进不了前 5 页说明 Google 不认为这词跟站相关

    const residual = tokensOf(q.query).filter((t) => !brandTokens.has(t));
    if (!residual.length) {
      brandSkipped++;
      continue;
    }

    // 覆盖判定用「去掉品牌词、疑问虚词、来源词、纯数字后剩下的内容词」
    const content = residual.filter(
      (t) => !FILLER.has(t) && !SOURCE_WORD.has(t) && !isBareNumber(t),
    );
    if (!content.length) {
      brandSkipped++;
      continue;
    }

    // 三级判定：已经有独立页 → 跳过；已有专门小节（h2/h3 命中）→ 跳过；
    // 只在正文提过 → 补节；三级都不中 → 新建页
    // ⚠️ heading 级必须算「已覆盖」而不是「缺节」：补进去的小节正是 heading 级，
    //    若两者都算缺口，报告永远显示同样的条数，看不出补节有没有生效（2026-11-04 实测：
    //    补完 19 站后总数 193→198 不降反升，原因就是这条）。
    const { level, page } = coverageLevel(content, pages);
    if (level === 'meta') {
      coveredSkipped++;
      continue;
    }
    if (level === 'heading') {
      headingSkipped++;
      continue;
    }
    if (level === 'body') {
      sectionRows.push({
        query: q.query,
        impressions: q.impressions,
        clicks: q.clicks,
        ctr: q.ctr,
        position: q.position,
        page: page.slug,
      });
      continue;
    }

    const near = nearestPage(q.query, pages);
    rows.push({
      query: q.query,
      impressions: q.impressions,
      clicks: q.clicks,
      ctr: q.ctr,
      position: q.position,
      type: suggestType(q.query),
      near: near ? near.page.slug : '—',
      action: q.impressions >= 50 && q.position <= 20 ? '该写' : '观察',
    });
  }

  rows.sort((a, b) => b.impressions - a.impressions);
  sectionRows.sort((a, b) => b.impressions - a.impressions);

  const lines = [];
  lines.push(`# ${siteName}（${host}）GSC 缺口词`);
  lines.push('');
  lines.push(`- 数据窗口：${window.start} → ${window.end}（GSC 延迟 2-3 天，截止日已回退 2 天）`);
  lines.push('- 数据来自 GSC API，未估算；筛选条件：曝光 ≥ 10、平均排名 ≤ 50、已建页可覆盖的跳过。');
  lines.push(
    `- 品牌词按残余词规则排除（站名 + 游戏名里的词扣掉后为空即跳过）；本次跳过品牌/导航词 ${brandSkipped} 条、已有独立页 ${coveredSkipped} 条、已有专门小节 ${headingSkipped} 条、只在正文提过 ${sectionRows.length} 条。`,
  );
  lines.push('');
  lines.push('> GSC query 只证明有人这么搜，不证明游戏里有这个东西。写页前素材仍按双源规则走。');
  lines.push('');
  lines.push('## 该新建的页（站里三级都没覆盖）');
  lines.push('');
  lines.push('| query | 曝光 | 点击 | CTR | 平均排名 | 建议页型 | 现有最接近的页 | 判定 |');
  lines.push('|---|---|---|---|---|---|---|---|');
  if (!rows.length) {
    lines.push('| （无） | — | — | — | — | — | — | — |');
  } else {
    for (const r of rows) {
      lines.push(
        `| ${cell(r.query)} | ${r.impressions} | ${r.clicks} | ${pct(r.ctr)} | ${r.position.toFixed(1)} | ${r.type} | ${cell(r.near)} | ${r.action} |`,
      );
    }
  }
  lines.push('');
  lines.push(`共 ${rows.length} 条候选，其中「该写」${rows.filter((r) => r.action === '该写').length} 条。`);
  lines.push('');

  lines.push('## 只缺小节（已有页在排名，别新开页）');
  lines.push('');
  lines.push(
    '这些词已经有页在排名，正文也顺带提过，只是该页没有对应的小节。新开页会和现有页抢同一个意图（自相残杀），正确动作是在落点页补一节，标题直接写这个词。补完这词会变成「已有专门小节」而不再出现在报告里 —— 这是补节是否生效的判据。',
  );
  lines.push('');
  lines.push('| query | 曝光 | 平均排名 | 落点页 |');
  lines.push('|---|---|---|---|');
  if (!sectionRows.length) {
    lines.push('| （无） | — | — | — |');
  } else {
    for (const r of sectionRows) {
      lines.push(
        `| ${cell(r.query)} | ${r.impressions} | ${r.position.toFixed(1)} | ${cell(r.page)} |`,
      );
    }
  }
  lines.push('');

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const out = path.join(OUT_DIR, `${slugOf(dir)}-gsc-gaps.md`);
  fs.writeFileSync(out, `${lines.join('\n')}\n`);
  return {
    out,
    count: rows.length,
    actionable: rows.filter((r) => r.action === '该写').length,
    sections: sectionRows.length,
    sectionsCovered: headingSkipped,
  };
}

/* ─── main ──────────────────────────────────────────────────────── */

if (REFRESH) {
  console.log('先跑 gsc-pull…\n');
  const pulled = spawnSync(
    process.execPath,
    [path.join(REPO, 'scripts', 'gsc-pull.mjs'), ...(SITE_ARG ? ['--site', resolveSiteDir(SITE_ARG) ?? SITE_ARG] : [])],
    { stdio: 'inherit', cwd: REPO },
  );
  if (pulled.status !== 0) {
    console.error(`\n✗ gsc-pull 失败（exit ${pulled.status}），不继续分析`);
    process.exit(pulled.status ?? 1);
  }
  console.log('');
}

if (!fs.existsSync(RAW_FILE)) {
  console.error(`✗ 找不到 ${path.relative(REPO, RAW_FILE)}`);
  console.error('  先跑 node scripts/gsc-pull.mjs（或加 --refresh 一步到位）');
  process.exit(2);
}

const raw = JSON.parse(fs.readFileSync(RAW_FILE, 'utf8'));

let dirs;
if (SITE_ARG) {
  const dir = resolveSiteDir(SITE_ARG);
  if (!dir) {
    console.error(`✗ 找不到站点目录：${SITE_ARG}`);
    process.exit(2);
  }
  dirs = [dir];
} else {
  dirs = listSiteDirs();
}

console.log(`GSC 缺口词：窗口 ${raw.window.start} → ${raw.window.end}\n`);

let written = 0;
const skipped = [];
for (const dir of dirs) {
  const host = ledgerHostOfDir(dir);
  const record = raw.sites?.[host];
  if (!record) {
    skipped.push(`${dir}（raw 里没有，可能上次拉数中断）`);
    continue;
  }
  if (record.status === 'forbidden' || record.status === 'error') {
    skipped.push(`${dir}（${record.status}）`);
    continue;
  }
  // 站点目录可能在上次拉数之后才建出来，缺目录就没法索引页面
  if (!fs.existsSync(path.join(REPO, dir))) {
    skipped.push(`${dir}（本地没有站点目录）`);
    continue;
  }
  const { out, count, actionable, sections } = writeReport(dir, record, raw.window);
  written++;
  console.log(
    `✓ ${path.relative(REPO, out)}  新页 ${count} 条（该写 ${actionable}）/ 补节 ${sections} 条`,
  );
}

console.log(`\n完成：写 ${written} 份，跳过 ${skipped.length} 站`);
if (skipped.length) {
  for (const s of skipped) console.log(`  · ${s}`);
}
