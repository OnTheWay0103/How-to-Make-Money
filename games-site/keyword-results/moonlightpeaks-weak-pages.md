# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/money-guide | 7953 | 88 | 1.11% | 6.3 | 0.51% | 2.17 | moonlight peaks money making | — |
| /guides/romance-guide | 7375 | 44 | 0.60% | 8.3 | 0.51% | 1.17 | can you date multiple people in moonlight peaks | — |
| /guides/gift-guide | 6687 | 70 | 1.05% | 8.1 | 0.51% | 2.05 | ludo gifts moonlight peaks | — |
| /guides/potions-guide | 3847 | 6 | 0.16% | 7.9 | 0.51% | 0.31 | moonlight peaks sunscreen | 改 title/description |
| /guides/fishing-guide | 1977 | 7 | 0.35% | 8.5 | 0.51% | 0.69 | moonlight peaks fish | — |
| /guides/beginner-guide | 1755 | 7 | 0.40% | 12.7 | 0.40% | 1.00 | moonlight peaks beginner tips | — |
| /guides/advanced-guide | 989 | 2 | 0.20% | 14.2 | 0.40% | 0.51 | moonlight peaks wiki | — |
| / | 818 | 5 | 0.61% | 12.6 | 0.40% | 1.53 | moonlight peaks wiki | — |
| /guides | 509 | 7 | 1.38% | 17.6 | 0.40% | 3.45 | moonlight peaks guide | — |
| /tier-list | 324 | 0 | 0.00% | 13.1 | 0.40% | 0.00 | moonlight peaks best crops | 改 title/description |
| /guides/mining-guide | 196 | 1 | 0.51% | 7.4 | 0.51% | 1.00 | how to mine moonlight | — |
| /guides/cooking-recipes-guide | 175 | 0 | 0.00% | 6.5 | 0.51% | 0.00 | gazpacho moonlight peaks | 改 title/description |

