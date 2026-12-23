# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3347 | 68 | 2.03% | 7.3 | 1.85% | 1.10 | how to play dirt town | — |
| /guides/multiplayer-guide | 2626 | 19 | 0.72% | 8.0 | 1.85% | 0.39 | dirt town multiplayer | 改 title/description |
| /guides/money-guide | 1452 | 18 | 1.24% | 7.5 | 1.85% | 0.67 | pay dirt town | — |
| / | 924 | 22 | 2.38% | 8.3 | 1.85% | 1.29 | dirt town wiki | — |
| /guides/machines-guide | 810 | 20 | 2.47% | 7.0 | 1.85% | 1.34 | dirt town screener | — |
| /guides/demo-walkthrough-guide | 782 | 13 | 1.66% | 9.0 | 1.85% | 0.90 | dirt town demo | — |
| /guides/grade-sticks-guide | 481 | 5 | 1.04% | 7.1 | 1.85% | 0.56 | dirt town grade sticks | — |
| /about | 119 | 3 | 2.52% | 8.7 | 1.85% | 1.36 | dirt town wiki | — |

