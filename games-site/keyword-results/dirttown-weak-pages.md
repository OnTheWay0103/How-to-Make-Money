# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5735 | 121 | 2.11% | 6.6 | 1.06% | 2.00 | dirt town tutorial | — |
| /guides/multiplayer-guide | 4474 | 24 | 0.54% | 7.9 | 1.06% | 0.51 | dirt town multiplayer | — |
| /guides/money-guide | 2129 | 21 | 0.99% | 7.2 | 1.06% | 0.93 | pay dirt town | — |
| /guides/demo-walkthrough-guide | 1937 | 29 | 1.50% | 7.9 | 1.06% | 1.42 | dirt town demo | — |
| /guides/machines-guide | 1584 | 33 | 2.08% | 6.7 | 1.06% | 1.97 | dirt town roller | — |
| / | 1045 | 23 | 2.20% | 8.3 | 1.06% | 2.08 | dirt town wiki | — |
| /guides/controls-guide | 1042 | 11 | 1.06% | 7.2 | 1.06% | 1.00 | dirt town what does float do | — |
| /guides/grade-sticks-guide | 867 | 8 | 0.92% | 7.4 | 1.06% | 0.87 | dirt town grade sticks | — |
| /about | 210 | 5 | 2.38% | 8.2 | 1.06% | 2.26 | who made dirt town | — |
| /guides/faq | 133 | 1 | 0.75% | 8.0 | 1.06% | 0.71 | dirt town dedicated server | — |
| /faq | 118 | 0 | 0.00% | 8.8 | 1.06% | 0.00 | is dirt town crossplay | 改 title/description |

