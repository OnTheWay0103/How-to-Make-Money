# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 562 | 46 | 8.19% | 5.3 | 5.03% | 1.63 | booster pack heroes final boss | — |
| /tier-list | 483 | 45 | 9.32% | 6.7 | 5.03% | 1.85 | booster pack heroes best relics | — |
| /guides/faq-guide | 417 | 2 | 0.48% | 5.9 | 5.03% | 0.10 | booster pack heroes ps5 | 改 title/description |
| /guides/how-to-get-all-relics | 382 | 3 | 0.79% | 8.5 | 5.03% | 0.16 | booster pack heroes how to get all relics | 改 title/description |
| / | 312 | 36 | 11.54% | 7.0 | 5.03% | 2.29 | booster pack heroes wiki | — |
| /guides/beginner-guide | 230 | 9 | 3.91% | 6.2 | 5.03% | 0.78 | how many acts in booster pack heroes | — |
| /guides | 159 | 1 | 0.63% | 8.1 | 5.03% | 0.12 | booster pack heroes wiki | 改 title/description |
| /guides/unit-synergies | 130 | 8 | 6.15% | 5.3 | 5.03% | 1.22 | booster pack heroes best build | — |

