# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/ships-guide | 1189 | 12 | 1.01% | 8.1 | 1.01% | 1.00 | sailwind ships | — |
| /guides/fishing-cooking-guide | 1004 | 13 | 1.29% | 7.1 | 1.01% | 1.28 | sailwind scurvy | — |
| /guides/money-trading-guide | 787 | 6 | 0.76% | 8.1 | 1.01% | 0.76 | sailwind reputation | — |
| /guides/navigation-guide | 695 | 6 | 0.86% | 8.1 | 1.01% | 0.86 | sailwind map | — |
| / | 555 | 8 | 1.44% | 8.1 | 1.01% | 1.43 | sailwind wiki | — |
| /guides/sails-rigging-guide | 533 | 7 | 1.31% | 7.9 | 1.01% | 1.30 | sailwind sails | — |
| /guides | 488 | 7 | 1.43% | 9.5 | 1.01% | 1.42 | sailwind wiki | — |
| /guides/mods-coop-guide | 485 | 3 | 0.62% | 7.4 | 1.01% | 0.61 | sailwind multiplayer | — |
| /guides/beginner-guide | 456 | 2 | 0.44% | 8.7 | 1.01% | 0.43 | sailwind ships | 改 title/description |

