# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4784 | 104 | 2.17% | 6.8 | 1.11% | 1.97 | dirt town tutorial | — |
| /guides/multiplayer-guide | 3837 | 24 | 0.63% | 8.0 | 1.11% | 0.57 | dirt town multiplayer | — |
| /guides/money-guide | 1899 | 21 | 1.11% | 7.2 | 1.11% | 1.00 | pay dirt town | — |
| /guides/demo-walkthrough-guide | 1496 | 21 | 1.40% | 8.1 | 1.11% | 1.27 | dirt town demo | — |
| /guides/machines-guide | 1265 | 30 | 2.37% | 6.8 | 1.11% | 2.14 | dirt town roller | — |
| / | 1004 | 22 | 2.19% | 8.3 | 1.11% | 1.98 | dirt town wiki | — |
| /guides/grade-sticks-guide | 718 | 7 | 0.97% | 7.2 | 1.11% | 0.88 | dirt town grade sticks | — |
| /guides/controls-guide | 498 | 2 | 0.40% | 7.1 | 1.11% | 0.36 | dirt town switch between vehicles | 改 title/description |
| /about | 182 | 5 | 2.75% | 8.3 | 1.11% | 2.48 | who made dirt town | — |
| /guides/faq | 109 | 1 | 0.92% | 7.8 | 1.11% | 0.83 | dirt town dedicated server | — |
| /faq | 107 | 0 | 0.00% | 8.8 | 1.11% | 0.00 | is dirt town crossplay | 改 title/description |

