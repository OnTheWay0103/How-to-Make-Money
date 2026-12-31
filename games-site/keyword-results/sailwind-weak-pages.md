# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/ships-guide | 1869 | 21 | 1.12% | 7.8 | 1.12% | 1.00 | sailwind ships | — |
| /guides/fishing-cooking-guide | 1258 | 19 | 1.51% | 6.8 | 1.12% | 1.34 | sailwind scurvy | — |
| /guides/money-trading-guide | 1218 | 12 | 0.99% | 7.6 | 1.12% | 0.88 | sailwind trade winds | — |
| /guides/navigation-guide | 1029 | 13 | 1.26% | 7.9 | 1.12% | 1.12 | sailwind map | — |
| /guides/sails-rigging-guide | 802 | 13 | 1.62% | 7.2 | 1.12% | 1.44 | sailwind sails | — |
| /guides | 713 | 8 | 1.12% | 9.0 | 1.12% | 1.00 | sailwind wiki | — |
| / | 674 | 10 | 1.48% | 7.9 | 1.12% | 1.32 | sailwind wiki | — |
| /guides/mods-coop-guide | 647 | 4 | 0.62% | 7.2 | 1.12% | 0.55 | sailwind multiplayer | — |
| /guides/beginner-guide | 630 | 4 | 0.63% | 8.2 | 1.12% | 0.57 | sailwind ships | — |

