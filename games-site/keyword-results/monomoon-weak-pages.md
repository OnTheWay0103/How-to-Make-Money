# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 5662 | 123 | 2.17% | 7.4 | 1.77% | 1.23 | monomoon golden feathers | — |
| /guides/beginner-guide | 2252 | 33 | 1.47% | 8.8 | 1.77% | 0.83 | monomoon wiki | — |
| /guides/elevator-codes-guide | 1416 | 58 | 4.10% | 7.5 | 1.77% | 2.32 | monomoon elevator | — |
| /guides/map-coordinates-guide | 1016 | 21 | 2.07% | 8.2 | 1.77% | 1.17 | monomoon map coordinates | — |
| /guides/faq | 1010 | 2 | 0.20% | 7.2 | 1.77% | 0.11 | monomoon ps5 | 改 title/description |
| /guides/red-temple-puzzle-solutions | 952 | 5 | 0.53% | 8.1 | 1.77% | 0.30 | monomoon red temple | 改 title/description |
| / | 556 | 12 | 2.16% | 8.2 | 1.77% | 1.22 | monomoon wiki | — |
| /guides/runes-translation-guide | 416 | 3 | 0.72% | 8.1 | 1.77% | 0.41 | monomoon golden feathers translation | 改 title/description |

