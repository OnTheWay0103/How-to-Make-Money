# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 5613 | 48 | 0.86% | 8.3 | 0.89% | 0.96 | waterpark simulator ticket machine | — |
| /guides/staff-management-guide | 5589 | 50 | 0.89% | 6.0 | 0.89% | 1.00 | waterpark simulator star employees | — |
| /guides/park-design-layout-guide | 2410 | 78 | 3.24% | 8.4 | 0.89% | 3.62 | water park layout designer | — |
| /guides/controls-guide | 2244 | 17 | 0.76% | 6.6 | 0.89% | 0.85 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 2052 | 8 | 0.39% | 6.4 | 0.89% | 0.44 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2015 | 33 | 1.64% | 8.6 | 0.89% | 1.83 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1521 | 12 | 0.79% | 7.1 | 0.89% | 0.88 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1399 | 24 | 1.72% | 6.9 | 0.89% | 1.92 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1296 | 6 | 0.46% | 6.4 | 0.89% | 0.52 | waterpark simulator panicking guests | — |
| /guides/layout-designer-planner-guide | 865 | 32 | 3.70% | 11.7 | — | — | water park planner | 样本不足 |
| /guides/co-op-multiplayer-guide | 782 | 3 | 0.38% | 6.5 | 0.89% | 0.43 | waterpark simulator multiplayer | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 770 | 14 | 1.82% | 6.1 | 0.89% | 2.03 | waterpark bathroom | — |
| /guides/endgame-guide | 675 | 5 | 0.74% | 11.7 | — | — | waterpark simulator roadmap | 样本不足 |
| /tier-list | 595 | 17 | 2.86% | 6.4 | 0.89% | 3.19 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 405 | 12 | 2.96% | 4.6 | 0.89% | 3.31 | waterpark simulator halloween event | — |

