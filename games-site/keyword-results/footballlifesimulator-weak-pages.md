# Football Life Simulator Wiki（footballlifesimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 441 | 22 | 4.99% | 5.0 | 4.99% | 1.00 | football life simulator guide | — |
| / | 349 | 26 | 7.45% | 4.1 | 4.99% | 1.49 | football life simulator memorial banner | — |
| /guides/city-guide | 134 | 11 | 8.21% | 4.5 | 4.99% | 1.65 | football life simulator guide | — |
| /guides/match-guide | 122 | 1 | 0.82% | 5.6 | 4.99% | 0.16 | football life simulator guide | 改 title/description |
| /guides/money-guide | 104 | 2 | 1.92% | 6.9 | 4.99% | 0.39 | a oplaca sie | 改 title/description |

