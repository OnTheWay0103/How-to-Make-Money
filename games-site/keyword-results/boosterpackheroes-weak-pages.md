# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 311 | 24 | 7.72% | 5.9 | 4.62% | 1.67 | booster pack heroes final boss | — |
| /guides/faq-guide | 244 | 1 | 0.41% | 6.4 | 4.62% | 0.09 | booster pack heroes ps5 | 改 title/description |
| /tier-list | 223 | 21 | 9.42% | 6.9 | 4.62% | 2.04 | booster pack heroes best relics | — |
| / | 202 | 21 | 10.40% | 8.0 | 4.62% | 2.25 | booster pack heroes wiki | — |
| /guides/beginner-guide | 132 | 2 | 1.52% | 6.8 | 4.62% | 0.33 | how many acts in booster pack heroes | 改 title/description |
| /guides/how-to-get-all-relics | 129 | 1 | 0.78% | 9.6 | 4.62% | 0.17 | booster pack heroes how to get all relics | 改 title/description |

