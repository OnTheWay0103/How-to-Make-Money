# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 671 | 55 | 8.20% | 5.2 | 4.68% | 1.75 | booster pack heroes final boss | — |
| /tier-list | 540 | 51 | 9.44% | 6.7 | 4.68% | 2.02 | booster pack heroes best relics | — |
| /guides/faq-guide | 447 | 2 | 0.45% | 5.9 | 4.68% | 0.10 | booster pack heroes ps5 | 改 title/description |
| /guides/how-to-get-all-relics | 445 | 3 | 0.67% | 8.5 | 4.68% | 0.14 | booster pack heroes how to get all relics | 改 title/description |
| / | 334 | 38 | 11.38% | 6.9 | 4.68% | 2.43 | booster pack heroes wiki | — |
| /guides/beginner-guide | 253 | 9 | 3.56% | 6.2 | 4.68% | 0.76 | booster pack heroes gate to the stars | — |
| /guides | 175 | 2 | 1.14% | 8.1 | 4.68% | 0.24 | booster pack heroes wiki | 改 title/description |
| /guides/unit-synergies | 138 | 8 | 5.80% | 5.1 | 4.68% | 1.24 | booster pack heroes best build | — |

