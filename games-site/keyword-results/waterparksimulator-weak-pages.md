# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5534 | 58 | 1.05% | 6.0 | 1.05% | 1.00 | waterpark simulator star employees | — |
| /guides | 5430 | 43 | 0.79% | 8.4 | 1.05% | 0.76 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2374 | 80 | 3.37% | 8.5 | 1.05% | 3.22 | water park layout designer | — |
| /guides/controls-guide | 2231 | 19 | 0.85% | 6.6 | 1.05% | 0.81 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 1964 | 7 | 0.36% | 6.5 | 1.05% | 0.34 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 1905 | 32 | 1.68% | 8.7 | 1.05% | 1.60 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1492 | 12 | 0.80% | 7.1 | 1.05% | 0.77 | how long is a day in waterpark simulator | — |
| /guides/research-tree-guide | 1363 | 25 | 1.83% | 7.0 | 1.05% | 1.75 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1205 | 6 | 0.50% | 6.5 | 1.05% | 0.48 | waterpark simulator panicking guests | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 761 | 10 | 1.31% | 6.1 | 1.05% | 1.25 | waterpark bathroom | — |
| /guides/layout-designer-planner-guide | 747 | 29 | 3.88% | 12.4 | — | — | water park planner | 样本不足 |
| /guides/co-op-multiplayer-guide | 675 | 3 | 0.44% | 6.6 | 1.05% | 0.42 | waterpark simulator multiplayer | 改 title/description |
| /guides/endgame-guide | 643 | 4 | 0.62% | 12.0 | — | — | waterpark simulator roadmap | 样本不足 |
| /tier-list | 536 | 14 | 2.61% | 6.8 | 1.05% | 2.49 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 376 | 12 | 3.19% | 4.6 | 1.05% | 3.05 | waterpark simulator halloween event | — |

