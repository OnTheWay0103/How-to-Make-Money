# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 8370 | 159 | 1.90% | 7.6 | 1.67% | 1.14 | monomoon golden feathers | — |
| /guides/beginner-guide | 2880 | 49 | 1.70% | 8.5 | 1.67% | 1.02 | monomoon wiki | — |
| /guides/elevator-codes-guide | 2367 | 96 | 4.06% | 7.2 | 1.67% | 2.43 | monomoon elevator | — |
| /guides/map-coordinates-guide | 1776 | 29 | 1.63% | 7.9 | 1.67% | 0.98 | monomoon map coordinates | — |
| /guides/faq | 1431 | 3 | 0.21% | 7.2 | 1.67% | 0.13 | monomoon ps5 | 改 title/description |
| /guides/red-temple-puzzle-solutions | 1261 | 8 | 0.63% | 7.9 | 1.67% | 0.38 | monomoon red temple | 改 title/description |
| / | 719 | 16 | 2.23% | 8.2 | 1.67% | 1.33 | monomoon wiki | — |
| /guides/runes-translation-guide | 448 | 3 | 0.67% | 7.9 | 1.67% | 0.40 | monomoon golden feathers translation | 改 title/description |

