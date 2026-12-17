# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 3723 | 94 | 2.52% | 7.4 | 1.58% | 1.60 | monomoon golden feathers | — |
| /guides/beginner-guide | 1623 | 23 | 1.42% | 8.7 | 1.58% | 0.90 | monomoon wiki | — |
| /guides/elevator-codes-guide | 912 | 36 | 3.95% | 7.7 | 1.58% | 2.50 | monomoon elevator | — |
| /guides/map-coordinates-guide | 784 | 18 | 2.30% | 8.3 | 1.58% | 1.45 | monomoon map coordinates | — |
| /guides/red-temple-puzzle-solutions | 693 | 4 | 0.58% | 8.4 | 1.58% | 0.37 | monomoon red temple | 改 title/description |
| /guides/faq | 502 | 1 | 0.20% | 7.0 | 1.58% | 0.13 | monomoon ps5 | 改 title/description |
| /guides/runes-translation-guide | 408 | 3 | 0.74% | 8.2 | 1.58% | 0.47 | monomoon golden feathers translation | 改 title/description |
| / | 402 | 7 | 1.74% | 8.1 | 1.58% | 1.10 | monomoon wiki | — |

