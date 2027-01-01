# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 4533 | 29 | 0.64% | 7.2 | 2.06% | 0.31 | gone fishing game | 改 title/description |
| /guides/gone-fishing-legendary-fish | 2246 | 35 | 1.56% | 6.7 | 2.06% | 0.76 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-enemies-guide | 1842 | 38 | 2.06% | 6.3 | 2.06% | 1.00 | gone fishing monsters | — |
| /guides/gone-fishing-lake-entity-boss | 1625 | 107 | 6.58% | 4.8 | 2.06% | 3.19 | gone fishing boss | — |
| /guides/gone-fishing-best-perks | 906 | 43 | 4.75% | 4.0 | 2.06% | 2.30 | gone fishing best perks | — |
| /guides | 887 | 24 | 2.71% | 8.8 | 2.06% | 1.31 | gone fishing guide | — |
| /guides/gone-fishing-sacrifice-quota | 354 | 8 | 2.26% | 4.1 | 2.06% | 1.10 | — | — |
| /tier-list | 282 | 1 | 0.35% | 6.5 | 2.06% | 0.17 | gone fishing totems | 改 title/description |
| / | 260 | 5 | 1.92% | 9.9 | 2.06% | 0.93 | gone fishing wiki | — |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（51.7%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/gone-fishing-beginner-guide | 0.64% | 45 | 46.67% | -5.0pt | — |
| /guides/gone-fishing-legendary-fish | 1.56% | 36 | 55.56% | 3.9pt | — |
| /guides/gone-fishing-enemies-guide | 2.06% | 47 | 65.96% | 14.3pt | — |
| /guides/gone-fishing-lake-entity-boss | 6.58% | 122 | 50.00% | -1.7pt | — |
| /guides/gone-fishing-best-perks | 4.75% | 48 | 41.67% | -10.0pt | — |
| /guides | 2.71% | 30 | 53.33% | 1.7pt | — |
| /guides/gone-fishing-sacrifice-quota | 2.26% | 12 | 66.67% | 15.0pt | 样本不足 |
| /tier-list | 0.35% | 5 | 60.00% | 8.3pt | 样本不足 |
| / | 1.92% | 17 | 58.82% | 7.2pt | 样本不足 |

