# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 5563 | 46 | 0.83% | 8.3 | 0.96% | 0.87 | waterpark simulator ticket machine | — |
| /guides/staff-management-guide | 5549 | 53 | 0.96% | 6.0 | 0.96% | 1.00 | waterpark simulator star employees | — |
| /guides/park-design-layout-guide | 2395 | 78 | 3.26% | 8.5 | 0.96% | 3.41 | water park layout designer | — |
| /guides/controls-guide | 2245 | 17 | 0.76% | 6.6 | 0.96% | 0.79 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 2004 | 8 | 0.40% | 6.4 | 0.96% | 0.42 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 1974 | 32 | 1.62% | 8.6 | 0.96% | 1.70 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1508 | 12 | 0.80% | 7.1 | 0.96% | 0.83 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1387 | 24 | 1.73% | 7.0 | 0.96% | 1.81 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1256 | 6 | 0.48% | 6.4 | 0.96% | 0.50 | waterpark simulator panicking guests | — |
| /guides/layout-designer-planner-guide | 812 | 31 | 3.82% | 12.0 | — | — | water park planner | 样本不足 |
| /guides/toilets-bathrooms-mess-guide | 777 | 14 | 1.80% | 6.1 | 0.96% | 1.89 | waterpark bathroom | — |
| /guides/co-op-multiplayer-guide | 733 | 3 | 0.41% | 6.6 | 0.96% | 0.43 | waterpark simulator multiplayer | 改 title/description |
| /guides/endgame-guide | 658 | 4 | 0.61% | 11.9 | — | — | waterpark simulator roadmap | 样本不足 |
| /tier-list | 582 | 15 | 2.58% | 6.5 | 0.96% | 2.70 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 388 | 11 | 2.84% | 4.6 | 0.96% | 2.97 | waterpark simulator halloween event | — |

