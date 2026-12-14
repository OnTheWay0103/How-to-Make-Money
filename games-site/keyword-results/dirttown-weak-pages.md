# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 1444 | 29 | 2.01% | 7.8 | 1.87% | 1.07 | dirt town tutorial | — |
| /guides/machines-guide | 619 | 20 | 3.23% | 7.0 | 1.87% | 1.73 | dirt town screener | — |
| / | 616 | 13 | 2.11% | 8.1 | 1.87% | 1.13 | dirt town wiki | — |
| /guides/multiplayer-guide | 374 | 2 | 0.53% | 8.3 | 1.87% | 0.29 | dirt town dedicated server | 改 title/description |
| /guides/money-guide | 346 | 6 | 1.73% | 7.8 | 1.87% | 0.93 | dirt town how to make money | — |
| /guides/grade-sticks-guide | 267 | 3 | 1.12% | 6.5 | 1.87% | 0.60 | dirt town grade sticks | — |

