# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/ships-guide | 1435 | 13 | 0.91% | 8.0 | 0.92% | 0.98 | sailwind ships | — |
| /guides/fishing-cooking-guide | 1110 | 15 | 1.35% | 7.0 | 0.92% | 1.46 | sailwind scurvy | — |
| /guides/money-trading-guide | 975 | 9 | 0.92% | 7.8 | 0.92% | 1.00 | sailwind trade winds | — |
| /guides/navigation-guide | 845 | 7 | 0.83% | 8.0 | 0.92% | 0.90 | sailwind map | — |
| /guides/sails-rigging-guide | 656 | 11 | 1.68% | 7.5 | 0.92% | 1.82 | sailwind sails | — |
| /guides | 607 | 7 | 1.15% | 9.1 | 0.92% | 1.25 | sailwind wiki | — |
| / | 600 | 8 | 1.33% | 8.2 | 0.92% | 1.44 | sailwind wiki | — |
| /guides/mods-coop-guide | 547 | 3 | 0.55% | 7.3 | 0.92% | 0.59 | sailwind multiplayer | — |
| /guides/beginner-guide | 526 | 2 | 0.38% | 8.5 | 0.92% | 0.41 | sailwind ships | 改 title/description |

