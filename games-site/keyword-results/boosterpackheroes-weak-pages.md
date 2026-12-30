# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 1150 | 83 | 7.22% | 5.2 | 5.70% | 1.27 | booster pack heroes final boss | — |
| /guides/how-to-get-all-relics | 807 | 13 | 1.61% | 8.1 | 5.70% | 0.28 | booster pack heroes how to get all relics | 改 title/description |
| /tier-list | 702 | 67 | 9.54% | 6.7 | 5.70% | 1.68 | booster pack heroes best relics | — |
| /guides/faq-guide | 531 | 5 | 0.94% | 5.7 | 5.70% | 0.17 | booster pack heroes ps5 | 改 title/description |
| / | 415 | 49 | 11.81% | 6.6 | 5.70% | 2.07 | booster pack heroes wiki | — |
| /guides/beginner-guide | 328 | 12 | 3.66% | 5.7 | 5.70% | 0.64 | booster pack heroes gate to the stars | — |
| /guides | 222 | 4 | 1.80% | 7.8 | 5.70% | 0.32 | booster pack heroes wiki | 改 title/description |
| /guides/best-relic-builds | 201 | 15 | 7.46% | 7.2 | 5.70% | 1.31 | booster pack heroes best relics | — |
| /guides/unit-synergies | 158 | 9 | 5.70% | 5.0 | 5.70% | 1.00 | booster pack heroes best build | — |

