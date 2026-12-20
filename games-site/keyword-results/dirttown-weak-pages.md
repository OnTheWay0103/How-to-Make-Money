# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2348 | 51 | 2.17% | 7.7 | 1.64% | 1.32 | how to play dirt town | — |
| /guides/multiplayer-guide | 1522 | 12 | 0.79% | 8.2 | 1.64% | 0.48 | dirt town dedicated server | 改 title/description |
| /guides/money-guide | 983 | 14 | 1.42% | 7.6 | 1.64% | 0.87 | pay dirt town | — |
| / | 752 | 14 | 1.86% | 8.4 | 1.64% | 1.13 | dirt town wiki | — |
| /guides/machines-guide | 680 | 20 | 2.94% | 7.1 | 1.64% | 1.79 | dirt town screener | — |
| /guides/grade-sticks-guide | 326 | 3 | 0.92% | 6.9 | 1.64% | 0.56 | dirt town grade sticks | — |

