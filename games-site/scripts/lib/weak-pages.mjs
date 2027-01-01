/**
 * GSC 弱页判定 —— 「排得上、但 CTR 明显偏低」的落地页 → 改 title/description 清单。
 *
 * 口径唯一来源：`scripts/gsc-weak-pages.mjs`（出 {slug}-weak-pages.md）与
 * `scripts/maintenance-queue.mjs`（把弱页转成维护任务）都调这里，避免两份口径漂移 ——
 * 报告说「改 title」而队列不认，就是原来 93 条待办躺了 2 个月的失效类。
 *
 * ⚠️ 批 1 只用 GSC 的 CTR 口径（同排名桶内自参照）。MUST NOT 假装做过 GA4 参与率联合判定。
 *
 * 为什么不引入外部 CTR 基准（如「第 3 名应有 10% CTR」）：
 *   行业基准随查询意图、SERP 富摘要、品牌词比例大幅波动，套到我们这种小站上
 *   会得出「所有页都该改」的结论。这里只用站内自参照：同排名桶内部比。
 */

/* 排名桶：同一桶里的页面面对的 SERP 形态相近，CTR 才有可比性 */
export const BUCKETS = [
  { label: '1-3', min: 1, max: 3 },
  { label: '4-10', min: 4, max: 10 },
  { label: '11-20', min: 11, max: 20 },
  { label: '21-50', min: 21, max: 50 },
];
export const MIN_IMPRESSIONS = 100; // 低于 100 次曝光，CTR 波动太大，不判定
export const MIN_BUCKET = 3; // 桶内不足 3 页，中位数没有意义
export const WEAK_RATIO = 0.5; // CTR < 桶内中位数的一半 → 标题/描述没吸引力
export const WEAK_ACTION = '改 title/description';

/* ─── 工具 ──────────────────────────────────────────────────────── */

export function median(values) {
  const a = [...values].sort((x, y) => x - y);
  const mid = Math.floor(a.length / 2);
  return a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2;
}

/** GSC 的 page 是完整 URL，报告里只留路径，和 GA4 landingPage 口径一致。 */
export function pathOf(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

/**
 * 页面级聚合键：origin + pathname，丢掉 `#锚点`。
 *
 * 实测坑（2026-11-04，aincradwiki）：GSC 的 page 维度会把页内锚点当成独立 URL
 * 返回 —— 同一个 `/guides/builds-guide` 被拆成 20 行（`#build-1-…`、`#solo-play-rankings` 等），
 * 直接按原始 URL 分桶会得出「同一页既有 6.37% 又有 0.00%」这种荒谬结论。
 * 锚点不是落地页，MUST 合并回路径再算 CTR。
 */
export function pageKey(url) {
  try {
    const u = new URL(url);
    return `${u.origin}${u.pathname}`;
  } catch {
    return url;
  }
}

/** 把 GSC 的原始 page 行按路径合并（点击/曝光求和，排名按曝光加权）。 */
export function aggregatePages(rows) {
  const acc = new Map();
  for (const r of rows) {
    const key = pageKey(r.page);
    const cur = acc.get(key) ?? { page: key, clicks: 0, impressions: 0, weighted: 0 };
    cur.clicks += r.clicks;
    cur.impressions += r.impressions;
    cur.weighted += r.position * r.impressions;
    acc.set(key, cur);
  }
  return [...acc.values()].map((p) => ({
    page: p.page,
    clicks: p.clicks,
    impressions: p.impressions,
    ctr: p.impressions ? p.clicks / p.impressions : 0,
    position: p.impressions ? p.weighted / p.impressions : 0,
  }));
}

/**
 * 每个落地页曝光最高的 query —— 改标题时至少知道这页主要靠哪条词进来。
 * pairs 同样带锚点变体，先按 (query, 路径) 合并再取最大。
 */
export function topQueryByPage(pairs = []) {
  const pairAcc = new Map();
  for (const p of pairs) {
    const key = `${p.query}\u0000${pageKey(p.page)}`;
    const cur = pairAcc.get(key);
    if (cur) cur.impressions += p.impressions;
    else pairAcc.set(key, { query: p.query, page: pageKey(p.page), impressions: p.impressions });
  }
  const top = new Map();
  for (const p of pairAcc.values()) {
    const cur = top.get(p.page);
    if (!cur || p.impressions > cur.impressions) top.set(p.page, p);
  }
  return top;
}

/**
 * 算一个 GSC site record 的弱页行。
 *
 * @returns {{bucket, page, impressions, clicks, ctr, position, median, ratio, query, action, weak}[]}
 *   page 是路径（`/guides/xxx`）；weak = 该行判定为「改 title/description」。
 */
export function weakPageRows(record) {
  const topQuery = topQueryByPage(record.pairs ?? []);
  const pages = aggregatePages(record.pages ?? []);
  const eligible = pages.filter((p) => p.impressions >= MIN_IMPRESSIONS);
  const judged = eligible.filter((p) => p.position >= 1 && p.position <= 50);

  const rows = [];
  for (const bucket of BUCKETS) {
    const inBucket = judged.filter((p) => p.position >= bucket.min && p.position <= bucket.max);
    if (!inBucket.length) continue;
    const enough = inBucket.length >= MIN_BUCKET;
    const med = enough ? median(inBucket.map((p) => p.ctr)) : null;

    for (const p of inBucket) {
      // 倍数 < 1 = 比同桶中位数差；倍数用来让人自己判断差距有多大
      const ratio = enough && med ? p.ctr / med : null;
      const weak = enough && ratio != null && ratio < WEAK_RATIO;
      rows.push({
        bucket: bucket.label,
        page: pathOf(p.page),
        impressions: p.impressions,
        clicks: p.clicks,
        ctr: p.ctr,
        position: p.position,
        median: med,
        ratio,
        query: topQuery.get(p.page)?.query ?? '—',
        action: !enough ? '样本不足' : weak ? WEAK_ACTION : '—',
        weak,
      });
    }
  }
  rows.sort((a, b) => b.impressions - a.impressions);
  return rows;
}

/** 只留 weak=true 的行（维护队列用）。 */
export function weakPageTasks(record) {
  return weakPageRows(record).filter((r) => r.weak);
}

/* ─── 设备维度（2027-01-01 加，GSC device 维度） ─────────────────── */

/**
 * 移动端 CTR 明显低于桌面端的页 —— 典型的「标题在移动端被截断」信号。
 *
 * 为什么看设备：Google 的 title 在手机 SERP 上大约 60 字符就会被截断，
 * 桌面端能显示 ~70+；一个页整体 CTR 正常、但手机端远低于桌面端，
 * 通常说明 title 前半段没放对（放到后半段的词手机上被切掉了）。
 *
 * 口径（站内自参照，不引入外部基准）：
 *   - 用 pageDevices（page + device 两维，锚点先合并回路径）；
 *   - 要求 mobile impressions ≥ MIN_IMPRESSIONS 且 desktop impressions ≥ MIN_IMPRESSIONS*2（样本太小不判）；
 *   - mobile CTR < desktop CTR × DEVICE_RATIO 且差值 ≥ 1 个百分点 → 判为 mobile-gap；
 *   - 只看 /guides/ 页（改 title 的对象）。
 */
export const DEVICE_RATIO = 0.6;
export const DEVICE_MIN_MOBILE = 200;
export const DEVICE_MIN_DESKTOP = 50;
export const DEVICE_GAP_ACTION = 'mobile title 前置主词 / 缩短 title';

export function deviceGapRows(record) {
  const rows = Array.isArray(record?.pageDevices) ? record.pageDevices : [];
  if (!rows.length) return [];
  const acc = new Map(); // pathname -> {mobile, desktop}
  for (const r of rows) {
    const dev = String(r.device || '').toUpperCase();
    if (dev !== 'MOBILE' && dev !== 'DESKTOP') continue;
    const key = pathOf(r.page);
    const cur = acc.get(key) ?? { page: key, mobile: { clicks: 0, impressions: 0 }, desktop: { clicks: 0, impressions: 0 } };
    const slot = dev === 'MOBILE' ? cur.mobile : cur.desktop;
    slot.clicks += r.clicks ?? 0;
    slot.impressions += r.impressions ?? 0;
    acc.set(key, cur);
  }
  const out = [];
  for (const c of acc.values()) {
    if (!c.page.startsWith('/guides/')) continue;
    const m = c.mobile, d = c.desktop;
    if (m.impressions < DEVICE_MIN_MOBILE || d.impressions < DEVICE_MIN_DESKTOP) continue;
    const mctr = m.clicks / m.impressions, dctr = d.clicks / d.impressions;
    if (dctr <= 0) continue;
    const ratio = mctr / dctr;
    const diff = dctr - mctr;
    const gap = ratio < DEVICE_RATIO && diff >= 0.01;
    out.push({ page: c.page, mobileImpressions: m.impressions, mobileClicks: m.clicks, mobileCtr: mctr, desktopImpressions: d.impressions, desktopClicks: d.clicks, desktopCtr: dctr, ratio, weak: gap });
  }
  out.sort((a, b) => b.mobileImpressions - a.mobileImpressions);
  return out;
}

/** 只留 mobile-gap 为 true 的行（维护队列用）。 */
export function deviceGapTasks(record) {
  return deviceGapRows(record).filter((r) => r.weak);
}
