# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 905 | 71 | 7.85% | 5.3 | 4.63% | 1.70 | booster pack heroes final boss | — |
| /tier-list | 625 | 58 | 9.28% | 6.7 | 4.63% | 2.01 | booster pack heroes best relics | — |
| /guides/how-to-get-all-relics | 604 | 8 | 1.32% | 8.1 | 4.63% | 0.29 | booster pack heroes how to get all relics | 改 title/description |
| /guides/faq-guide | 488 | 4 | 0.82% | 5.8 | 4.63% | 0.18 | booster pack heroes ps5 | 改 title/description |
| / | 372 | 41 | 11.02% | 6.7 | 4.63% | 2.38 | booster pack heroes wiki | — |
| /guides/beginner-guide | 286 | 11 | 3.85% | 6.0 | 4.63% | 0.83 | booster pack heroes gate to the stars | — |
| /guides | 193 | 3 | 1.55% | 7.8 | 4.63% | 0.34 | booster pack heroes wiki | 改 title/description |
| /guides/unit-synergies | 148 | 8 | 5.41% | 5.1 | 4.63% | 1.17 | booster pack heroes best build | — |

