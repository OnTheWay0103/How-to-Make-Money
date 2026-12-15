# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 2429 | 57 | 2.35% | 7.7 | 1.30% | 1.81 | monomoon golden feathers | — |
| /guides/beginner-guide | 995 | 14 | 1.41% | 9.0 | 1.30% | 1.09 | monomoon wiki | — |
| /guides/elevator-codes-guide | 674 | 25 | 3.71% | 7.9 | 1.30% | 2.86 | monomoon elevator | — |
| /guides/map-coordinates-guide | 639 | 12 | 1.88% | 8.2 | 1.30% | 1.45 | monomoon map coordinates | — |
| /guides/red-temple-puzzle-solutions | 460 | 4 | 0.87% | 8.8 | 1.30% | 0.67 | monomoon red temple | — |
| / | 338 | 4 | 1.18% | 8.2 | 1.30% | 0.91 | monomoon wiki | — |
| /guides/runes-translation-guide | 264 | 2 | 0.76% | 8.1 | 1.30% | 0.58 | monomoon golden feathers translation | — |
| /guides/faq | 260 | 1 | 0.38% | 7.0 | 1.30% | 0.30 | monomoon console | 改 title/description |

