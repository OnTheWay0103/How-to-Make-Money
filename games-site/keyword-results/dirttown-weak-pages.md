# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4416 | 96 | 2.17% | 6.9 | 1.48% | 1.47 | dirt town tutorial | — |
| /guides/multiplayer-guide | 3614 | 24 | 0.66% | 7.9 | 1.48% | 0.45 | dirt town multiplayer | 改 title/description |
| /guides/money-guide | 1800 | 20 | 1.11% | 7.3 | 1.48% | 0.75 | pay dirt town | — |
| /guides/demo-walkthrough-guide | 1352 | 20 | 1.48% | 8.3 | 1.48% | 1.00 | dirt town demo | — |
| /guides/machines-guide | 1149 | 26 | 2.26% | 6.8 | 1.48% | 1.53 | dirt town roller | — |
| / | 989 | 22 | 2.22% | 8.3 | 1.48% | 1.50 | dirt town wiki | — |
| /guides/grade-sticks-guide | 670 | 7 | 1.04% | 7.2 | 1.48% | 0.71 | dirt town grade sticks | — |
| /guides/controls-guide | 317 | 0 | 0.00% | 6.9 | 1.48% | 0.00 | dirt town what does float do | 改 title/description |
| /about | 168 | 5 | 2.98% | 8.3 | 1.48% | 2.01 | dirt town wiki | — |

