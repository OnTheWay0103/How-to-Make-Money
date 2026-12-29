# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/money-guide | 7641 | 81 | 1.06% | 6.4 | 0.55% | 1.93 | moonlight peaks money making | — |
| /guides/romance-guide | 7567 | 46 | 0.61% | 8.3 | 0.55% | 1.11 | can you date multiple people in moonlight peaks | — |
| /guides/gift-guide | 6947 | 76 | 1.09% | 8.1 | 0.55% | 1.99 | ludo gifts moonlight peaks | — |
| /guides/potions-guide | 3802 | 6 | 0.16% | 8.0 | 0.55% | 0.29 | moonlight peaks sunscreen | 改 title/description |
| /guides/fishing-guide | 1976 | 8 | 0.40% | 8.6 | 0.55% | 0.74 | moonlight peaks fish | — |
| /guides/beginner-guide | 1817 | 7 | 0.39% | 12.7 | 0.39% | 1.00 | moonlight peaks beginner tips | — |
| /guides/advanced-guide | 1085 | 4 | 0.37% | 14.2 | 0.39% | 0.96 | moonlight peaks wiki | — |
| / | 866 | 5 | 0.58% | 12.4 | 0.39% | 1.50 | moonlight peaks wiki | — |
| /guides | 497 | 7 | 1.41% | 17.3 | 0.39% | 3.66 | moonlight peaks guide | — |
| /tier-list | 337 | 0 | 0.00% | 13.3 | 0.39% | 0.00 | moonlight peaks best crops | 改 title/description |
| /guides/mining-guide | 183 | 1 | 0.55% | 7.3 | 0.55% | 0.99 | how to mine moonlight | — |
| /guides/cooking-recipes-guide | 182 | 1 | 0.55% | 6.5 | 0.55% | 1.00 | gazpacho moonlight peaks | — |

