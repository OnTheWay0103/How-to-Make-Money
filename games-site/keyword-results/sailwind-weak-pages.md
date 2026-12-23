# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/ships-guide | 1099 | 12 | 1.09% | 8.1 | 1.09% | 1.00 | sailwind ships | — |
| /guides/fishing-cooking-guide | 969 | 13 | 1.34% | 7.2 | 1.09% | 1.23 | sailwind scurvy | — |
| /guides/money-trading-guide | 742 | 6 | 0.81% | 8.2 | 1.09% | 0.74 | sailwind reputation | — |
| /guides/navigation-guide | 643 | 6 | 0.93% | 8.1 | 1.09% | 0.85 | sailwind map | — |
| / | 536 | 8 | 1.49% | 8.1 | 1.09% | 1.37 | sailwind wiki | — |
| /guides/sails-rigging-guide | 500 | 6 | 1.20% | 8.1 | 1.09% | 1.10 | sailwind sails | — |
| /guides/mods-coop-guide | 459 | 3 | 0.65% | 7.4 | 1.09% | 0.60 | sailwind multiplayer | — |
| /guides/beginner-guide | 447 | 2 | 0.45% | 8.7 | 1.09% | 0.41 | sailwind ships | 改 title/description |
| /guides | 440 | 6 | 1.36% | 9.6 | 1.09% | 1.25 | sailwind wiki | — |

