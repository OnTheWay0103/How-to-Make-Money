# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 9031 | 165 | 1.83% | 7.5 | 1.61% | 1.14 | monomoon golden feathers | — |
| /guides/beginner-guide | 2928 | 49 | 1.67% | 8.5 | 1.61% | 1.04 | monomoon wiki | — |
| /guides/elevator-codes-guide | 2594 | 99 | 3.82% | 7.2 | 1.61% | 2.38 | monomoon elevator | — |
| /guides/map-coordinates-guide | 1948 | 30 | 1.54% | 7.9 | 1.61% | 0.96 | monomoon map coordinates | — |
| /guides/faq | 1495 | 3 | 0.20% | 7.1 | 1.61% | 0.12 | monomoon ps5 | 改 title/description |
| /guides/red-temple-puzzle-solutions | 1330 | 8 | 0.60% | 7.9 | 1.61% | 0.37 | monomoon red temple | 改 title/description |
| / | 761 | 17 | 2.23% | 8.1 | 1.61% | 1.39 | monomoon wiki | — |
| /guides/runes-translation-guide | 456 | 3 | 0.66% | 7.9 | 1.61% | 0.41 | monomoon golden feathers translation | 改 title/description |

