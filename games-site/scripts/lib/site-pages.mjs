/**
 * 站点页面索引 —— 把 keyword-coverage.mjs 的「词 → 页」匹配逻辑抽成公共模块。
 *
 * 为什么单独抽出来：GSC 缺口词（gsc-gaps.mjs）要判断「这个词是不是已经有页了」，
 * 口径必须和内容生产阶段的 keyword-coverage 完全一致，否则同一句话在两个报告里
 * 会得出不同结论（一个说未落地、一个说已覆盖），人就没法相信任何一个。
 *
 * ⚠️ 分词规则与 scripts/keyword-coverage.mjs 同源，改一处要同步改另一处。
 *    keyword-coverage 现在能跑，本次不重构它（重构风险大于收益），
 *    但两边的 STOP 表与 tokensOf 实现必须保持一致。
 */

import fs from 'node:fs';
import path from 'node:path';

/* ─── 分词 ──────────────────────────────────────────────────────── */

/**
 * 停用词 + 通用意图词：只判断「主题词是否命中」，不让 how/beat/guide 这类泛词决定结果。
 * 这张表就是 keyword-coverage.mjs 第 92-96 行的原样拷贝。
 */
const STOP = new Set([
  'how', 'to', 'the', 'a', 'an', 'is', 'in', 'for', 'of', 'and', 'on', 'do', 'does',
  'guide', 'best', 'beat', 'defeat', 'kill', 'get', 'find', 'use', 'fix', 'unlock',
  'location', 'locations', 'which', 'what', 'where', 'when', 'why', 'vs', 'all', 'my',
]);

/** 把查询词/页面文本切成实词（小写、去标点、去停用词、单字符丢弃）。 */
export function tokensOf(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
}

/* ─── 页面索引 ──────────────────────────────────────────────────── */

/**
 * 扫一个站点里「算落地页」的页面：
 *   1. content/guides/*.md —— slug / title / description / keywords
 *   2. app/<dir>/page.tsx 里 FAQ_ITEMS 非空的问答路由页（/faq、/tier-list 这类）
 * 只把自带问答数组的路由页算作内容页，避免把 /about、/privacy 这类信任页当落地页。
 *
 * 2026-11-04 补：除了元信息，还索引**正文**与**小标题**，分三级判定。
 * 起因是 GSC 缺口词拿元信息当覆盖依据，`shift at midnight net pongsak` 明明
 * 在 story-walkthrough 正文里写过，仍被判成缺口 —— 照这个结论去写新页就是重复页。
 * 三级含义：
 *   meta    → 有独立页（真不用写）
 *   heading → 有页但没有这一节（补节，别新开页）
 *   body    → 正文提过但没成节（补节，多半只需加一段 + 小标题）
 * 三级都不中 → 才是真正该新建的页。
 *
 * @returns {{slug: string, haystack: string, tokens: Set<string>,
 *            headingText: string, headingTokens: Set<string>,
 *            bodyText: string, bodyTokens: Set<string>}[]}
 */
export function indexSitePages(siteDir) {
  const pages = [];

  const guidesDir = path.join(siteDir, 'content', 'guides');
  if (fs.existsSync(guidesDir)) {
    for (const f of fs.readdirSync(guidesDir).filter((x) => x.endsWith('.md'))) {
      const raw = fs.readFileSync(path.join(guidesDir, f), 'utf8');
      const get = (k) =>
        (raw.match(new RegExp(`^${k}:\\s*["']?(.+?)["']?\\s*$`, 'm')) || [])[1] || '';
      const kwLine = (raw.match(/^keywords:\s*\[(.+?)\]/m) || [])[1] || '';
      const slug = f.replace(/\.md$/, '');
      const haystack = [slug, get('title'), get('description'), kwLine].join(' ').toLowerCase();
      // 只取 h2/h3：h1 是页面主题（已进 haystack），h2/h3 才是「节」
      const headingText = [haystack, ...(raw.match(/^#{2,3}\s+.+$/gm) || [])]
        .join(' ')
        .toLowerCase();
      const bodyText = [headingText, raw].join(' ').toLowerCase();
      pages.push({
        slug,
        haystack,
        // tokens 不带 description：keyword-coverage 也是这么算的，口径不能在这里悄悄变
        tokens: new Set(tokensOf([slug, get('title'), kwLine].join(' '))),
        headingText,
        headingTokens: new Set(tokensOf(headingText)),
        bodyText,
        bodyTokens: new Set(tokensOf(bodyText)),
      });
    }
  }

  const appDir = path.join(siteDir, 'app');
  for (const entry of fs.existsSync(appDir) ? fs.readdirSync(appDir, { withFileTypes: true }) : []) {
    if (!entry.isDirectory()) continue;
    const file = path.join(appDir, entry.name, 'page.tsx');
    if (!fs.existsSync(file)) continue;
    const raw = fs.readFileSync(file, 'utf8');
    const items = raw.match(/FAQ_ITEMS[^=]*=\s*\[([\s\S]*?)\n\];/);
    if (!items || !items[1].trim()) continue;
    const qa = [...items[1].matchAll(/question:\s*['"]([^'"]+)['"][\s\S]*?answer:\s*['"]([^'"]+)['"]/g)]
      .map((m) => `${m[1]} ${m[2]}`)
      .join(' ');
    const get = (k) => (raw.match(new RegExp(`${k}:\\s*\\n?\\s*['"]([^'"]+)['"]`)) || [])[1] || '';
    const hay = [entry.name, get('title'), get('description'), qa].join(' ').toLowerCase();
    pages.push({
      slug: entry.name,
      haystack: hay,
      tokens: new Set(tokensOf(hay)),
      // 路由页没有 md 小标题，问答内容本身就是「节」
      headingText: hay,
      headingTokens: new Set(tokensOf(hay)),
      bodyText: hay,
      bodyTokens: new Set(tokensOf(hay)),
    });
  }

  return pages;
}

/* ─── 匹配 ──────────────────────────────────────────────────────── */

function overlap(queryTokens, page) {
  return queryTokens.filter((t) => page.tokens.has(t) || page.haystack.includes(t)).length;
}

/**
 * 查询词是否已被某个页面覆盖：全部实词都落在同一页的 tokens / haystack 里才算命中。
 * 没有实词（比如 `how to beat` 全是停用词）时不算命中 —— 这种词也没法判断意图。
 *
 * @returns {{hit: object|null, score: number}} score = 最佳页面的实词重合数
 */
export function matchQuery(query, pages) {
  const toks = tokensOf(query);
  if (!toks.length) return { hit: null, score: 0 };
  let bestScore = 0;
  for (const p of pages) {
    const n = overlap(toks, p);
    if (n === toks.length) return { hit: p, score: n };
    if (n > bestScore) bestScore = n;
  }
  return { hit: null, score: bestScore };
}

/**
 * 未命中页面里 token 重合度最高的那个 —— 用来在缺口词报告里给出「现有最接近的页」，
 * 让人一眼看出是「补现有页」还是「新开一页」。一个都不沾时返回 null。
 */
export function nearestPage(query, pages) {
  const toks = tokensOf(query);
  if (!toks.length) return null;
  let best = null;
  let bestScore = 0;
  for (const p of pages) {
    const n = overlap(toks, p);
    if (n > bestScore) {
      best = p;
      bestScore = n;
    }
  }
  return best ? { page: best, matched: bestScore } : null;
}

/* ─── 覆盖层级 ──────────────────────────────────────────────────── */

/**
 * 单一复数后缀的词形容错：`gates` ↔ `gate`、`classes` ↔ `class`。
 * 不做真正的词干化（那会把 `bosses` 削成 `bosse`），只补这一种最常见的差异。
 */
const sameToken = (a, b) =>
  a === b || `${a}s` === b || `${b}s` === a || `${a}es` === b || `${b}es` === a;

/** 这段文本是否覆盖这些词：子串命中，或与文本 token 属同一词形。 */
export function coversTokens(text, tokenSet, tokens) {
  if (!tokens.length) return false;
  return tokens.every(
    (t) => text.includes(t) || [...tokenSet].some((pt) => sameToken(t, pt)),
  );
}

const LEVELS = [
  ['meta', (p) => [p.haystack, p.tokens]],
  ['heading', (p) => [p.headingText, p.headingTokens]],
  ['body', (p) => [p.bodyText, p.bodyTokens]],
];

/**
 * 这组内容词在站内被覆盖到的最浅层级；三级都不中说明站里没有这个话题。
 *
 * 判定顺序 meta → heading → body 是「越浅越算已覆盖」，因为浅层命中意味着
 * 读者在页面上**第一眼**就能看到这个词，深层命中只说明顺带提过。
 *
 * @returns {{level: 'meta'|'heading'|'body'|null, page: object|null}}
 */
export function coverageLevel(tokens, pages) {
  if (!tokens.length) return { level: null, page: null };
  for (const [level, pick] of LEVELS) {
    for (const p of pages) {
      const [text, set] = pick(p);
      if (coversTokens(text, set, tokens)) return { level, page: p };
    }
  }
  return { level: null, page: null };
}

/* ─── 站点显示名 ────────────────────────────────────────────────── */

/**
 * 读 `lib/seo-config.ts` 的 `SITE_CONFIG.name`（如 "Aincrad Wiki"）。
 * 缺口词要按「站名 + 游戏名」排除品牌词，站名从配置里取而不是从目录名猜。
 */
export function siteNameOf(siteDir) {
  const file = path.join(siteDir, 'lib', 'seo-config.ts');
  if (!fs.existsSync(file)) return '';
  const raw = fs.readFileSync(file, 'utf8');
  return (raw.match(/\bname:\s*['"]([^'"]+)['"]/) || [])[1] || '';
}

/**
 * 游戏官方写法（如 `Echoes of Aincrad`）。
 *
 * 为什么需要它：品牌词排除只拿站名（`Aincrad Wiki`）当依据是不够的 —— 站名里往往只有
 * 游戏名的**后半截**，于是 `echoes of aincrad` 这种纯品牌词会漏过筛选，
 * 在 2026-11-04 首跑里表现为「跳过品牌词 0 条」。
 * schema.ts 里 VideoGame 结构的第一个带引号的 name 就是游戏名（模板 `/templates/wiki-base/lib/schema.ts:53`）。
 */
export function gameNameOf(siteDir) {
  const file = path.join(siteDir, 'lib', 'schema.ts');
  if (!fs.existsSync(file)) return '';
  const raw = fs.readFileSync(file, 'utf8');
  // `name: SITE_CONFIG.name` 不带引号，会被这条正则跳过，正好命中后面写死的游戏名
  return (raw.match(/\bname:\s*['"]([^'"]+)['"]/) || [])[1] || '';
}
