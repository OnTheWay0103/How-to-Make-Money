# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 432 | 32 | 7.41% | 5.7 | 3.85% | 1.93 | booster pack heroes final boss | — |
| /tier-list | 359 | 29 | 8.08% | 6.8 | 3.85% | 2.10 | booster pack heroes best relics | — |
| /guides/faq-guide | 315 | 1 | 0.32% | 6.2 | 3.85% | 0.08 | booster pack heroes ps5 | 改 title/description |
| / | 261 | 29 | 11.11% | 7.2 | 3.85% | 2.89 | booster pack heroes wiki | — |
| /guides/how-to-get-all-relics | 245 | 1 | 0.41% | 8.9 | 3.85% | 0.11 | booster pack heroes how to get all relics | 改 title/description |
| /guides/beginner-guide | 179 | 5 | 2.79% | 6.8 | 3.85% | 0.73 | how many acts in booster pack heroes | — |
| /guides | 133 | 1 | 0.75% | 8.1 | 3.85% | 0.20 | booster pack heroes wiki | 改 title/description |
| /guides/unit-synergies | 102 | 5 | 4.90% | 5.4 | 3.85% | 1.27 | booster pack heroes best build | — |

