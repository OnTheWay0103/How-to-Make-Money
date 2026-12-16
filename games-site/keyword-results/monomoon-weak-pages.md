# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 2778 | 73 | 2.63% | 7.6 | 1.60% | 1.64 | monomoon golden feathers | — |
| /guides/beginner-guide | 1267 | 20 | 1.58% | 8.7 | 1.60% | 0.99 | monomoon wiki | — |
| /guides/elevator-codes-guide | 762 | 26 | 3.41% | 7.9 | 1.60% | 2.13 | monomoon elevator | — |
| /guides/map-coordinates-guide | 710 | 17 | 2.39% | 8.3 | 1.60% | 1.50 | monomoon map coordinates | — |
| /guides/red-temple-puzzle-solutions | 558 | 4 | 0.72% | 8.6 | 1.60% | 0.45 | monomoon red temple | 改 title/description |
| / | 370 | 6 | 1.62% | 8.2 | 1.60% | 1.01 | monomoon wiki | — |
| /guides/runes-translation-guide | 311 | 3 | 0.96% | 8.2 | 1.60% | 0.60 | monomoon golden feathers translation | — |
| /guides/faq | 297 | 1 | 0.34% | 7.2 | 1.60% | 0.21 | monomoon console | 改 title/description |

