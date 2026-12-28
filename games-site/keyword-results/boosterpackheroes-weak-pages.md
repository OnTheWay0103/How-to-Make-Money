# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 792 | 65 | 8.21% | 5.2 | 4.80% | 1.71 | booster pack heroes final boss | — |
| /tier-list | 589 | 52 | 8.83% | 6.7 | 4.80% | 1.84 | booster pack heroes best relics | — |
| /guides/how-to-get-all-relics | 529 | 5 | 0.95% | 8.3 | 4.80% | 0.20 | booster pack heroes how to get all relics | 改 title/description |
| /guides/faq-guide | 466 | 2 | 0.43% | 5.8 | 4.80% | 0.09 | booster pack heroes ps5 | 改 title/description |
| / | 357 | 40 | 11.20% | 6.8 | 4.80% | 2.33 | booster pack heroes wiki | — |
| /guides/beginner-guide | 272 | 11 | 4.04% | 6.0 | 4.80% | 0.84 | booster pack heroes gate to the stars | — |
| /guides | 181 | 2 | 1.10% | 8.1 | 4.80% | 0.23 | booster pack heroes wiki | 改 title/description |
| /guides/unit-synergies | 144 | 8 | 5.56% | 5.1 | 4.80% | 1.16 | booster pack heroes best build | — |

