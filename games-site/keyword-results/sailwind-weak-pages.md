# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fishing-cooking-guide | 894 | 13 | 1.45% | 7.2 | 1.06% | 1.37 | sailwind scurvy | — |
| /guides/ships-guide | 891 | 9 | 1.01% | 8.2 | 1.06% | 0.95 | sailwind ships | — |
| /guides/money-trading-guide | 672 | 6 | 0.89% | 8.2 | 1.06% | 0.84 | sailwind reputation | — |
| /guides/navigation-guide | 536 | 6 | 1.12% | 8.1 | 1.06% | 1.05 | sailwind map | — |
| / | 472 | 7 | 1.48% | 8.1 | 1.06% | 1.39 | sailwind wiki | — |
| /guides/beginner-guide | 423 | 2 | 0.47% | 8.7 | 1.06% | 0.44 | sailwind ships | 改 title/description |
| /guides/sails-rigging-guide | 416 | 5 | 1.20% | 8.2 | 1.06% | 1.13 | sailwind sails | — |
| /guides/mods-coop-guide | 415 | 3 | 0.72% | 7.3 | 1.06% | 0.68 | sailwind multiplayer | — |

