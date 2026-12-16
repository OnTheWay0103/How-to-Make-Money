# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 3108 | 84 | 2.70% | 7.5 | 1.53% | 1.77 | monomoon golden feathers | — |
| /guides/beginner-guide | 1469 | 22 | 1.50% | 8.7 | 1.53% | 0.98 | monomoon wiki | — |
| /guides/elevator-codes-guide | 835 | 34 | 4.07% | 7.8 | 1.53% | 2.67 | monomoon elevator | — |
| /guides/map-coordinates-guide | 746 | 18 | 2.41% | 8.3 | 1.53% | 1.58 | monomoon map coordinates | — |
| /guides/red-temple-puzzle-solutions | 644 | 4 | 0.62% | 8.5 | 1.53% | 0.41 | monomoon red temple | 改 title/description |
| /guides/faq | 400 | 1 | 0.25% | 6.9 | 1.53% | 0.16 | monomoon console | 改 title/description |
| / | 386 | 6 | 1.55% | 8.2 | 1.53% | 1.02 | monomoon wiki | — |
| /guides/runes-translation-guide | 370 | 3 | 0.81% | 8.2 | 1.53% | 0.53 | monomoon golden feathers translation | — |

