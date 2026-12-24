# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3624 | 71 | 1.96% | 7.2 | 1.91% | 1.03 | dirt town tutorial | — |
| /guides/multiplayer-guide | 2915 | 20 | 0.69% | 7.9 | 1.91% | 0.36 | dirt town multiplayer | 改 title/description |
| /guides/money-guide | 1582 | 18 | 1.14% | 7.4 | 1.91% | 0.60 | pay dirt town | — |
| / | 941 | 22 | 2.34% | 8.3 | 1.91% | 1.23 | dirt town wiki | — |
| /guides/demo-walkthrough-guide | 917 | 17 | 1.85% | 8.7 | 1.91% | 0.97 | dirt town demo | — |
| /guides/machines-guide | 905 | 22 | 2.43% | 7.0 | 1.91% | 1.28 | dirt town screener | — |
| /guides/grade-sticks-guide | 538 | 5 | 0.93% | 7.2 | 1.91% | 0.49 | dirt town grade sticks | 改 title/description |
| /about | 127 | 3 | 2.36% | 8.5 | 1.91% | 1.24 | dirt town wiki | — |

