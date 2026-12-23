# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5882 | 52 | 0.88% | 6.0 | 1.31% | 0.68 | waterpark simulator star employees | — |
| /guides | 5626 | 50 | 0.89% | 8.3 | 1.31% | 0.68 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2540 | 89 | 3.50% | 8.2 | 1.31% | 2.68 | water park layout designer | — |
| /guides/controls-guide | 2190 | 16 | 0.73% | 6.6 | 1.31% | 0.56 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 2121 | 8 | 0.38% | 6.4 | 1.31% | 0.29 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2102 | 39 | 1.86% | 8.4 | 1.31% | 1.42 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1549 | 12 | 0.77% | 7.1 | 1.31% | 0.59 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1451 | 25 | 1.72% | 6.8 | 1.31% | 1.32 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1322 | 6 | 0.45% | 6.4 | 1.31% | 0.35 | waterpark simulator panicking guests | 改 title/description |
| /guides/layout-designer-planner-guide | 1094 | 37 | 3.38% | 11.1 | 0.74% | 4.59 | water park planner | — |
| /guides/co-op-multiplayer-guide | 1085 | 4 | 0.37% | 6.5 | 1.31% | 0.28 | waterpark simulator multiplayer | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 742 | 14 | 1.89% | 5.9 | 1.31% | 1.44 | waterpark bathroom | — |
| /guides/endgame-guide | 678 | 5 | 0.74% | 11.7 | 0.74% | 1.00 | waterpark simulator wonder attraction 6 prestige | — |
| /tier-list | 615 | 18 | 2.93% | 6.6 | 1.31% | 2.24 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 405 | 9 | 2.22% | 4.7 | 1.31% | 1.70 | waterpark simulator halloween event | — |
| /about | 114 | 0 | 0.00% | 11.2 | 0.74% | 0.00 | who made waterpark simulator | 改 title/description |
| /guides/shelves-multistand-staff-guide | 101 | 4 | 3.96% | 4.7 | 1.31% | 3.03 | waterpark simulator restock shelf | — |

