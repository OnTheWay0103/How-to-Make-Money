# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 10761 | 172 | 1.60% | 7.6 | 1.53% | 1.04 | monomoon golden feathers | — |
| /guides/elevator-codes-guide | 3196 | 117 | 3.66% | 7.1 | 1.53% | 2.39 | monomoon elevator | — |
| /guides/beginner-guide | 3043 | 51 | 1.68% | 8.4 | 1.53% | 1.09 | monomoon wiki | — |
| /guides/map-coordinates-guide | 2387 | 35 | 1.47% | 7.9 | 1.53% | 0.96 | monomoon map | — |
| /guides/faq | 1693 | 4 | 0.24% | 7.1 | 1.53% | 0.15 | monomoon ps5 | 改 title/description |
| /guides/red-temple-puzzle-solutions | 1474 | 11 | 0.75% | 7.9 | 1.53% | 0.49 | monomoon red temple | 改 title/description |
| / | 802 | 19 | 2.37% | 8.1 | 1.53% | 1.55 | monomoon wiki | — |
| /guides/runes-translation-guide | 469 | 3 | 0.64% | 7.8 | 1.53% | 0.42 | monomoon golden feathers translation | 改 title/description |
| /tier-list | 109 | 2 | 1.83% | 11.5 | — | — | monomoon wiki | 样本不足 |

