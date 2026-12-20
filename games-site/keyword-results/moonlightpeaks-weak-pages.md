# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/romance-guide | 8951 | 67 | 0.75% | 8.2 | 0.75% | 1.00 | can you date multiple people in moonlight peaks | — |
| /guides/gift-guide | 8504 | 107 | 1.26% | 7.7 | 0.75% | 1.68 | moonlight peaks gifts | — |
| /guides/money-guide | 8474 | 99 | 1.17% | 6.3 | 0.75% | 1.56 | moonlight peaks money making | — |
| /guides/potions-guide | 4135 | 10 | 0.24% | 7.9 | 0.75% | 0.32 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 2221 | 11 | 0.50% | 12.5 | 0.50% | 1.00 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2003 | 7 | 0.35% | 8.4 | 0.75% | 0.47 | moonlight peaks fish | 改 title/description |
| /guides/advanced-guide | 1769 | 8 | 0.45% | 12.3 | 0.50% | 0.91 | moonlight peaks tips | — |
| / | 1286 | 7 | 0.54% | 11.1 | 0.50% | 1.10 | moonlight peaks wiki | — |
| /tier-list | 441 | 2 | 0.45% | 12.4 | 0.50% | 0.92 | moonlight peaks best crops | — |
| /guides | 425 | 6 | 1.41% | 15.3 | 0.50% | 2.85 | moonlight peaks guide | — |
| /guides/cooking-recipes-guide | 232 | 2 | 0.86% | 5.6 | 0.75% | 1.15 | gazpacho moonlight peaks | — |
| /guides/mining-guide | 162 | 1 | 0.62% | 6.8 | 0.75% | 0.82 | how to mine moonlight | — |

