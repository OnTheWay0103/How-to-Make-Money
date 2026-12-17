# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5587 | 56 | 1.00% | 6.0 | 1.00% | 1.00 | waterpark simulator star employees | — |
| /guides | 5499 | 44 | 0.80% | 8.4 | 1.00% | 0.80 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2366 | 78 | 3.30% | 8.6 | 1.00% | 3.29 | water park layout designer | — |
| /guides/controls-guide | 2218 | 18 | 0.81% | 6.6 | 1.00% | 0.81 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 1962 | 7 | 0.36% | 6.4 | 1.00% | 0.36 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 1954 | 32 | 1.64% | 8.6 | 1.00% | 1.63 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1496 | 12 | 0.80% | 7.1 | 1.00% | 0.80 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1380 | 24 | 1.74% | 7.0 | 1.00% | 1.74 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1225 | 6 | 0.49% | 6.5 | 1.00% | 0.49 | waterpark simulator panicking guests | 改 title/description |
| /guides/layout-designer-planner-guide | 773 | 30 | 3.88% | 12.3 | — | — | water park planner | 样本不足 |
| /guides/toilets-bathrooms-mess-guide | 769 | 11 | 1.43% | 6.1 | 1.00% | 1.43 | waterpark bathroom | — |
| /guides/co-op-multiplayer-guide | 688 | 3 | 0.44% | 6.6 | 1.00% | 0.44 | waterpark simulator multiplayer | 改 title/description |
| /guides/endgame-guide | 648 | 4 | 0.62% | 12.0 | — | — | waterpark simulator roadmap | 样本不足 |
| /tier-list | 570 | 15 | 2.63% | 6.5 | 1.00% | 2.63 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 380 | 12 | 3.16% | 4.6 | 1.00% | 3.15 | waterpark simulator halloween event | — |

