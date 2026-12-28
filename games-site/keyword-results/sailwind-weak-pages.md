# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/ships-guide | 1640 | 17 | 1.04% | 7.9 | 1.06% | 0.97 | sailwind ships | — |
| /guides/fishing-cooking-guide | 1191 | 17 | 1.43% | 6.9 | 1.06% | 1.34 | sailwind scurvy | — |
| /guides/money-trading-guide | 1084 | 10 | 0.92% | 7.7 | 1.06% | 0.87 | sailwind trade winds | — |
| /guides/navigation-guide | 935 | 12 | 1.28% | 7.9 | 1.06% | 1.21 | sailwind map | — |
| /guides/sails-rigging-guide | 725 | 13 | 1.79% | 7.3 | 1.06% | 1.69 | sailwind sails | — |
| /guides | 658 | 7 | 1.06% | 9.1 | 1.06% | 1.00 | sailwind wiki | — |
| / | 631 | 8 | 1.27% | 8.1 | 1.06% | 1.19 | sailwind wiki | — |
| /guides/mods-coop-guide | 592 | 3 | 0.51% | 7.3 | 1.06% | 0.48 | sailwind multiplayer | 改 title/description |
| /guides/beginner-guide | 570 | 2 | 0.35% | 8.3 | 1.06% | 0.33 | sailwind ships | 改 title/description |

