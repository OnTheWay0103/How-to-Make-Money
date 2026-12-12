# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gift-guide | 10336 | 133 | 1.29% | 7.4 | 0.74% | 1.73 | moonlight peaks gift guide | — |
| /guides/romance-guide | 9662 | 84 | 0.87% | 8.1 | 0.74% | 1.17 | can you date multiple people in moonlight peaks | — |
| /guides/money-guide | 9596 | 110 | 1.15% | 6.3 | 0.74% | 1.54 | moonlight peaks money making | — |
| /guides/potions-guide | 4249 | 7 | 0.16% | 7.9 | 0.74% | 0.22 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 2953 | 19 | 0.64% | 11.6 | 0.67% | 0.96 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2103 | 9 | 0.43% | 8.1 | 0.74% | 0.58 | moonlight peaks fish | — |
| /guides/advanced-guide | 1991 | 14 | 0.70% | 12.3 | 0.67% | 1.04 | moonlight peaks tips | — |
| / | 1697 | 5 | 0.29% | 9.7 | 0.74% | 0.40 | moonlight peaks wiki | 改 title/description |
| /tier-list | 445 | 2 | 0.45% | 11.9 | 0.67% | 0.67 | moonlight peaks best crops | — |
| /guides | 358 | 6 | 1.68% | 14.6 | 0.67% | 2.49 | moonlight peaks guide | — |
| /guides/cooking-recipes-guide | 250 | 4 | 1.60% | 5.3 | 0.74% | 2.15 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 162 | 1 | 0.62% | 6.4 | 0.74% | 0.83 | — | — |

