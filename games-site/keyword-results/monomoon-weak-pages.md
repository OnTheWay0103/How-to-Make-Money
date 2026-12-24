# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 7600 | 154 | 2.03% | 7.5 | 1.72% | 1.18 | monomoon golden feathers | — |
| /guides/beginner-guide | 2816 | 47 | 1.67% | 8.5 | 1.72% | 0.97 | monomoon wiki | — |
| /guides/elevator-codes-guide | 2156 | 91 | 4.22% | 7.3 | 1.72% | 2.45 | monomoon elevator | — |
| /guides/map-coordinates-guide | 1578 | 28 | 1.77% | 7.9 | 1.72% | 1.03 | monomoon map coordinates | — |
| /guides/faq | 1371 | 3 | 0.22% | 7.2 | 1.72% | 0.13 | monomoon ps5 | 改 title/description |
| /guides/red-temple-puzzle-solutions | 1173 | 7 | 0.60% | 8.0 | 1.72% | 0.35 | monomoon red temple | 改 title/description |
| / | 682 | 15 | 2.20% | 8.1 | 1.72% | 1.28 | monomoon wiki | — |
| /guides/runes-translation-guide | 438 | 3 | 0.68% | 8.0 | 1.72% | 0.40 | monomoon golden feathers translation | 改 title/description |

