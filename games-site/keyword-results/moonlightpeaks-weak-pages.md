# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gift-guide | 10197 | 135 | 1.32% | 7.3 | 0.67% | 1.99 | moonlight peaks gift guide | — |
| /guides/money-guide | 9988 | 113 | 1.13% | 6.2 | 0.67% | 1.70 | moonlight peaks money making | — |
| /guides/romance-guide | 9646 | 85 | 0.88% | 7.9 | 0.67% | 1.32 | can you date multiple people in moonlight peaks | — |
| /guides/quests-guide | 4660 | 31 | 0.67% | 9.8 | 0.67% | 1.00 | crest garden moonlight peaks | — |
| /guides/potions-guide | 4207 | 12 | 0.29% | 7.8 | 0.67% | 0.43 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 3116 | 19 | 0.61% | 11.1 | 0.68% | 0.89 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2070 | 9 | 0.43% | 7.9 | 0.67% | 0.65 | moonlight peaks fish | — |
| /guides/advanced-guide | 1982 | 15 | 0.76% | 12.2 | 0.68% | 1.11 | moonlight peaks tips | — |
| / | 1753 | 6 | 0.34% | 9.0 | 0.67% | 0.51 | moonlight peaks wiki | — |
| /tier-list | 434 | 2 | 0.46% | 11.5 | 0.68% | 0.67 | moonlight peaks best crops | — |
| /guides | 317 | 5 | 1.58% | 14.2 | 0.68% | 2.31 | moonlight peaks guide | — |
| /guides/cooking-recipes-guide | 246 | 4 | 1.63% | 5.2 | 0.67% | 2.44 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 162 | 1 | 0.62% | 6.4 | 0.67% | 0.93 | — | — |

