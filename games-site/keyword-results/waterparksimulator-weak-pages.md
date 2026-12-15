# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5548 | 58 | 1.05% | 6.0 | 1.05% | 1.00 | waterpark simulator star employees | — |
| /guides | 5316 | 41 | 0.77% | 8.4 | 1.05% | 0.74 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2345 | 77 | 3.28% | 8.5 | 1.05% | 3.14 | water park layout designer | — |
| /guides/controls-guide | 2209 | 19 | 0.86% | 6.6 | 1.05% | 0.82 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 1932 | 7 | 0.36% | 6.5 | 1.05% | 0.35 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 1898 | 34 | 1.79% | 8.7 | 1.05% | 1.71 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1471 | 11 | 0.75% | 7.1 | 1.05% | 0.72 | how long is a day in waterpark simulator | — |
| /guides/research-tree-guide | 1334 | 25 | 1.87% | 7.0 | 1.05% | 1.79 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1173 | 6 | 0.51% | 6.6 | 1.05% | 0.49 | waterpark simulator panicking guests | 改 title/description |
| / | 967 | 26 | 2.69% | 11.0 | 2.69% | 1.00 | waterpark simulator wiki | — |
| /guides/toilets-bathrooms-mess-guide | 747 | 9 | 1.20% | 6.1 | 1.05% | 1.15 | waterpark bathroom | — |
| /guides/layout-designer-planner-guide | 680 | 29 | 4.26% | 12.3 | 2.69% | 1.59 | water park planner | — |
| /guides/endgame-guide | 663 | 4 | 0.60% | 11.7 | 2.69% | 0.22 | waterpark simulator roadmap | 改 title/description |
| /guides/co-op-multiplayer-guide | 652 | 3 | 0.46% | 6.6 | 1.05% | 0.44 | waterpark simulator multiplayer | 改 title/description |
| /tier-list | 527 | 14 | 2.66% | 6.7 | 1.05% | 2.54 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 375 | 13 | 3.47% | 4.6 | 1.05% | 3.32 | waterpark simulator halloween event | — |

