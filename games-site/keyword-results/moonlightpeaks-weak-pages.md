# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gift-guide | 10354 | 134 | 1.29% | 7.5 | 0.83% | 1.57 | moonlight peaks gift guide | — |
| /guides/romance-guide | 9322 | 77 | 0.83% | 8.2 | 0.83% | 1.00 | can you date multiple people in moonlight peaks | — |
| /guides/money-guide | 9298 | 105 | 1.13% | 6.3 | 0.83% | 1.37 | moonlight peaks money making | — |
| /guides/potions-guide | 4188 | 7 | 0.17% | 7.9 | 0.83% | 0.20 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 2732 | 15 | 0.55% | 12.0 | 0.63% | 0.87 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2125 | 9 | 0.42% | 8.1 | 0.83% | 0.51 | moonlight peaks fish | — |
| /guides/advanced-guide | 1978 | 14 | 0.71% | 12.3 | 0.63% | 1.13 | moonlight peaks tips | — |
| /tier-list | 447 | 2 | 0.45% | 12.4 | 0.63% | 0.71 | moonlight peaks best crops | — |
| /guides | 386 | 6 | 1.55% | 15.0 | 0.63% | 2.47 | moonlight peaks guide | — |
| /guides/cooking-recipes-guide | 251 | 4 | 1.59% | 5.3 | 0.83% | 1.93 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 167 | 1 | 0.60% | 6.5 | 0.83% | 0.72 | — | — |

