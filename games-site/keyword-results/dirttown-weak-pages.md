# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4105 | 84 | 2.05% | 7.0 | 1.59% | 1.29 | dirt town tutorial | — |
| /guides/multiplayer-guide | 3436 | 24 | 0.70% | 7.9 | 1.59% | 0.44 | dirt town multiplayer | 改 title/description |
| /guides/money-guide | 1734 | 20 | 1.15% | 7.3 | 1.59% | 0.73 | pay dirt town | — |
| /guides/demo-walkthrough-guide | 1196 | 19 | 1.59% | 8.4 | 1.59% | 1.00 | dirt town demo | — |
| /guides/machines-guide | 1060 | 25 | 2.36% | 6.9 | 1.59% | 1.48 | dirt town roller | — |
| / | 970 | 22 | 2.27% | 8.3 | 1.59% | 1.43 | dirt town wiki | — |
| /guides/grade-sticks-guide | 638 | 7 | 1.10% | 7.2 | 1.59% | 0.69 | dirt town grade sticks | — |
| /guides/controls-guide | 196 | 0 | 0.00% | 7.0 | 1.59% | 0.00 | dirt town what does float do | 改 title/description |
| /about | 155 | 5 | 3.23% | 8.4 | 1.59% | 2.03 | dirt town wiki | — |

