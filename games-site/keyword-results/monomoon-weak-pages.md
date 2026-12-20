# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 5218 | 118 | 2.26% | 7.3 | 1.85% | 1.22 | monomoon golden feathers | — |
| /guides/beginner-guide | 2031 | 30 | 1.48% | 8.8 | 1.85% | 0.80 | monomoon wiki | — |
| /guides/elevator-codes-guide | 1237 | 52 | 4.20% | 7.5 | 1.85% | 2.27 | monomoon elevator | — |
| /guides/red-temple-puzzle-solutions | 880 | 4 | 0.45% | 8.2 | 1.85% | 0.25 | monomoon red temple | 改 title/description |
| /guides/map-coordinates-guide | 876 | 20 | 2.28% | 8.2 | 1.85% | 1.23 | monomoon map coordinates | — |
| /guides/faq | 866 | 2 | 0.23% | 7.1 | 1.85% | 0.12 | monomoon ps5 | 改 title/description |
| / | 493 | 11 | 2.23% | 8.0 | 1.85% | 1.20 | monomoon wiki | — |
| /guides/runes-translation-guide | 413 | 3 | 0.73% | 8.1 | 1.85% | 0.39 | monomoon golden feathers translation | 改 title/description |

