# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/romance-guide | 8497 | 56 | 0.66% | 8.3 | 0.60% | 1.09 | can you date multiple people in moonlight peaks | — |
| /guides/money-guide | 8175 | 96 | 1.17% | 6.3 | 0.60% | 1.95 | moonlight peaks money making | — |
| /guides/gift-guide | 7576 | 84 | 1.11% | 8.0 | 0.60% | 1.84 | moonlight peaks gifts | — |
| /guides/potions-guide | 4143 | 8 | 0.19% | 7.9 | 0.60% | 0.32 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/fishing-guide | 2067 | 8 | 0.39% | 8.5 | 0.60% | 0.64 | moonlight peaks fish | — |
| /guides/beginner-guide | 2008 | 9 | 0.45% | 12.9 | 0.46% | 0.97 | moonlight peaks beginner tips | — |
| /guides/advanced-guide | 1515 | 7 | 0.46% | 13.0 | 0.46% | 1.00 | moonlight peaks tips | — |
| / | 1097 | 6 | 0.55% | 11.7 | 0.46% | 1.18 | moonlight peaks wiki | — |
| /guides | 468 | 7 | 1.50% | 15.7 | 0.46% | 3.24 | moonlight peaks guide | — |
| /tier-list | 434 | 1 | 0.23% | 12.5 | 0.46% | 0.50 | moonlight peaks best crops | 改 title/description |
| /guides/cooking-recipes-guide | 224 | 1 | 0.45% | 5.8 | 0.60% | 0.74 | gazpacho moonlight peaks | — |
| /guides/mining-guide | 166 | 1 | 0.60% | 7.0 | 0.60% | 1.00 | how to mine moonlight | — |

