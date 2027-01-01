# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 4267 | 30 | 0.70% | 7.2 | 2.20% | 0.32 | gone fishing game | 改 title/description |
| /guides/gone-fishing-legendary-fish | 2185 | 35 | 1.60% | 6.7 | 2.20% | 0.73 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-enemies-guide | 1772 | 39 | 2.20% | 6.3 | 2.20% | 1.00 | gone fishing monsters | — |
| /guides/gone-fishing-lake-entity-boss | 1586 | 110 | 6.94% | 4.6 | 2.20% | 3.15 | gone fishing boss | — |
| /guides/gone-fishing-best-perks | 894 | 42 | 4.70% | 4.0 | 2.20% | 2.13 | gone fishing best perks | — |
| /guides | 824 | 26 | 3.16% | 8.6 | 2.20% | 1.43 | gone fishing guide | — |
| /guides/gone-fishing-sacrifice-quota | 345 | 8 | 2.32% | 4.0 | 2.20% | 1.05 | i want to know the exact number | — |
| / | 268 | 5 | 1.87% | 9.8 | 2.20% | 0.85 | gone fishing wiki | — |
| /tier-list | 268 | 2 | 0.75% | 6.4 | 2.20% | 0.34 | gone fishing totems | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（51.5%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/gone-fishing-beginner-guide | 0.70% | 45 | 46.67% | -4.8pt | — |
| /guides/gone-fishing-legendary-fish | 1.60% | 36 | 55.56% | 4.1pt | — |
| /guides/gone-fishing-enemies-guide | 2.20% | 47 | 65.96% | 14.5pt | — |
| /guides/gone-fishing-lake-entity-boss | 6.94% | 121 | 49.59% | -1.9pt | — |
| /guides/gone-fishing-best-perks | 4.70% | 48 | 41.67% | -9.8pt | — |
| /guides | 3.16% | 30 | 53.33% | 1.9pt | — |
| /guides/gone-fishing-sacrifice-quota | 2.32% | 12 | 66.67% | 15.2pt | 样本不足 |
| / | 1.87% | 17 | 58.82% | 7.4pt | 样本不足 |
| /tier-list | 0.75% | 5 | 60.00% | 8.5pt | 样本不足 |

