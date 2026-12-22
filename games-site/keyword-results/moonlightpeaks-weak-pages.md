# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/romance-guide | 8664 | 62 | 0.72% | 8.3 | 0.72% | 1.00 | can you date multiple people in moonlight peaks | — |
| /guides/money-guide | 8324 | 95 | 1.14% | 6.3 | 0.72% | 1.59 | moonlight peaks money making | — |
| /guides/gift-guide | 7959 | 94 | 1.18% | 7.9 | 0.72% | 1.65 | moonlight peaks gifts | — |
| /guides/potions-guide | 4150 | 8 | 0.19% | 7.9 | 0.72% | 0.27 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 2069 | 9 | 0.43% | 12.9 | 0.48% | 0.91 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2020 | 8 | 0.40% | 8.4 | 0.72% | 0.55 | moonlight peaks fish | — |
| /guides/advanced-guide | 1665 | 8 | 0.48% | 12.6 | 0.48% | 1.00 | moonlight peaks tips | — |
| / | 1180 | 7 | 0.59% | 11.4 | 0.48% | 1.23 | moonlight peaks wiki | — |
| /guides | 451 | 7 | 1.55% | 15.5 | 0.48% | 3.23 | moonlight peaks guide | — |
| /tier-list | 435 | 1 | 0.23% | 12.5 | 0.48% | 0.48 | moonlight peaks best crops | 改 title/description |
| /guides/cooking-recipes-guide | 233 | 2 | 0.86% | 5.7 | 0.72% | 1.20 | gazpacho moonlight peaks | — |
| /guides/mining-guide | 164 | 1 | 0.61% | 6.9 | 0.72% | 0.85 | how to mine moonlight | — |

