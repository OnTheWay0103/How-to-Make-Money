# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gift-guide | 10241 | 140 | 1.37% | 7.5 | 0.85% | 1.61 | moonlight peaks gift guide | — |
| /guides/romance-guide | 9297 | 79 | 0.85% | 8.1 | 0.85% | 1.00 | can you date multiple people in moonlight peaks | — |
| /guides/money-guide | 9209 | 105 | 1.14% | 6.3 | 0.85% | 1.34 | moonlight peaks money making | — |
| /guides/potions-guide | 4238 | 8 | 0.19% | 7.8 | 0.85% | 0.22 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 2643 | 15 | 0.57% | 12.0 | 0.56% | 1.01 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2143 | 8 | 0.37% | 8.1 | 0.85% | 0.44 | moonlight peaks fish | 改 title/description |
| /guides/advanced-guide | 1985 | 11 | 0.55% | 12.1 | 0.56% | 0.99 | moonlight peaks tips | — |
| /tier-list | 456 | 2 | 0.44% | 12.1 | 0.56% | 0.78 | moonlight peaks best crops | — |
| /guides | 417 | 6 | 1.44% | 14.7 | 0.56% | 2.57 | moonlight peaks guide | — |
| /guides/cooking-recipes-guide | 252 | 4 | 1.59% | 5.3 | 0.85% | 1.87 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 170 | 1 | 0.59% | 6.5 | 0.85% | 0.69 | — | — |

