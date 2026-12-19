# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fishing-cooking-guide | 854 | 13 | 1.52% | 7.2 | 1.11% | 1.37 | sailwind scurvy | — |
| /guides/ships-guide | 815 | 8 | 0.98% | 8.2 | 1.11% | 0.89 | sailwind ships | — |
| /guides/money-trading-guide | 642 | 6 | 0.93% | 8.2 | 1.11% | 0.84 | sailwind reputation | — |
| /guides/navigation-guide | 486 | 6 | 1.23% | 8.1 | 1.11% | 1.11 | sailwind map | — |
| / | 433 | 6 | 1.39% | 8.3 | 1.11% | 1.25 | sailwind wiki | — |
| /guides/beginner-guide | 402 | 2 | 0.50% | 8.8 | 1.11% | 0.45 | sailwind ships | 改 title/description |
| /guides/mods-coop-guide | 401 | 3 | 0.75% | 7.3 | 1.11% | 0.68 | sailwind multiplayer | — |
| /guides/sails-rigging-guide | 389 | 5 | 1.29% | 8.3 | 1.11% | 1.16 | sailwind sails | — |
| /guides | 254 | 2 | 0.79% | 11.3 | — | — | sailwind wiki | 样本不足 |

