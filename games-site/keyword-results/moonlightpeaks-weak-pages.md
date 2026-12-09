# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/money-guide | 9986 | 112 | 1.12% | 6.1 | 0.66% | 1.70 | moonlight peaks money making | — |
| /guides/gift-guide | 9977 | 133 | 1.33% | 7.2 | 0.66% | 2.02 | moonlight peaks gift guide | — |
| /guides/romance-guide | 9594 | 86 | 0.90% | 7.9 | 0.66% | 1.36 | can you date multiple people in moonlight peaks | — |
| /guides/quests-guide | 4549 | 30 | 0.66% | 9.4 | 0.66% | 1.00 | moonlight peaks dracula crest | — |
| /guides/potions-guide | 4175 | 14 | 0.34% | 7.6 | 0.66% | 0.51 | moonlight peaks alter ego elixir | — |
| /guides/fishing-guide | 2077 | 10 | 0.48% | 7.8 | 0.66% | 0.73 | moonlight peaks fish | — |
| /guides/advanced-guide | 1927 | 16 | 0.83% | 11.4 | — | — | moonlight peaks tips | 样本不足 |
| / | 1756 | 6 | 0.34% | 8.5 | 0.66% | 0.52 | moonlight peaks wiki | — |
| /guides | 279 | 5 | 1.79% | 13.1 | — | — | moonlight peaks guide | 样本不足 |
| /guides/cooking-recipes-guide | 242 | 5 | 2.07% | 5.1 | 0.66% | 3.13 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 160 | 1 | 0.63% | 6.5 | 0.66% | 0.95 | — | — |

