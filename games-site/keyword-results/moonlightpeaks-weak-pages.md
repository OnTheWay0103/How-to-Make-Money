# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gift-guide | 10238 | 132 | 1.29% | 7.4 | 0.68% | 1.90 | moonlight peaks gift guide | — |
| /guides/money-guide | 9767 | 112 | 1.15% | 6.2 | 0.68% | 1.69 | moonlight peaks money making | — |
| /guides/romance-guide | 9656 | 85 | 0.88% | 8.0 | 0.68% | 1.29 | can you date multiple people in moonlight peaks | — |
| /guides/quests-guide | 4704 | 32 | 0.68% | 10.0 | 0.68% | 1.00 | moonlight peaks dracula crest | — |
| /guides/potions-guide | 4230 | 10 | 0.24% | 7.8 | 0.68% | 0.35 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 3027 | 20 | 0.66% | 11.4 | 0.71% | 0.94 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2101 | 8 | 0.38% | 8.0 | 0.68% | 0.56 | moonlight peaks fish | — |
| /guides/advanced-guide | 2000 | 15 | 0.75% | 12.3 | 0.71% | 1.06 | moonlight peaks tips | — |
| / | 1746 | 6 | 0.34% | 9.5 | 0.68% | 0.51 | moonlight peaks wiki | — |
| /tier-list | 442 | 2 | 0.45% | 12.0 | 0.71% | 0.64 | moonlight peaks best crops | — |
| /guides | 333 | 5 | 1.50% | 14.6 | 0.71% | 2.13 | moonlight peaks guide | — |
| /guides/cooking-recipes-guide | 248 | 4 | 1.61% | 5.3 | 0.68% | 2.37 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 161 | 1 | 0.62% | 6.4 | 0.68% | 0.91 | — | — |

