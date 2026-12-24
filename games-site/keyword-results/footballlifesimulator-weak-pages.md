# Football Life Simulator Wiki（footballlifesimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 414 | 21 | 5.07% | 5.0 | 5.07% | 1.00 | how to play football life | — |
| / | 265 | 24 | 9.06% | 4.5 | 5.07% | 1.79 | football life wiki | — |
| /guides/city-guide | 133 | 11 | 8.27% | 4.5 | 5.07% | 1.63 | football life simulator guide | — |
| /guides/match-guide | 107 | 1 | 0.93% | 5.5 | 5.07% | 0.18 | thats not how the game works | 改 title/description |
| /guides/money-guide | 101 | 2 | 1.98% | 7.5 | 5.07% | 0.39 | a oplaca sie | 改 title/description |

