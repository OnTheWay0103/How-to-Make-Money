# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/romance-guide | 7955 | 49 | 0.62% | 8.3 | 0.58% | 1.06 | can you date multiple people in moonlight peaks | — |
| /guides/money-guide | 7594 | 86 | 1.13% | 6.4 | 0.58% | 1.95 | moonlight peaks money making | — |
| /guides/gift-guide | 7280 | 79 | 1.09% | 8.1 | 0.58% | 1.87 | ludo gifts moonlight peaks | — |
| /guides/potions-guide | 3864 | 6 | 0.16% | 8.0 | 0.58% | 0.27 | moonlight peaks sunscreen | 改 title/description |
| /guides/fishing-guide | 2025 | 8 | 0.40% | 8.5 | 0.58% | 0.68 | moonlight peaks fish | — |
| /guides/beginner-guide | 1839 | 9 | 0.49% | 12.9 | 0.49% | 1.00 | moonlight peaks beginner tips | — |
| /guides/advanced-guide | 1217 | 4 | 0.33% | 13.8 | 0.49% | 0.67 | moonlight peaks wiki | — |
| / | 928 | 5 | 0.54% | 12.4 | 0.49% | 1.10 | moonlight peaks wiki | — |
| /guides | 496 | 7 | 1.41% | 17.1 | 0.49% | 2.88 | moonlight peaks guide | — |
| /tier-list | 357 | 0 | 0.00% | 13.2 | 0.49% | 0.00 | moonlight peaks best crops | 改 title/description |
| /guides/cooking-recipes-guide | 189 | 1 | 0.53% | 6.3 | 0.58% | 0.91 | gazpacho moonlight peaks | — |
| /guides/mining-guide | 172 | 1 | 0.58% | 7.1 | 0.58% | 1.00 | how to mine moonlight | — |

