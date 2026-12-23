# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5782 | 50 | 0.86% | 6.0 | 0.89% | 0.97 | waterpark simulator star employees | — |
| /guides | 5627 | 50 | 0.89% | 8.3 | 0.89% | 1.00 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2525 | 85 | 3.37% | 8.3 | 0.89% | 3.79 | water park layout designer | — |
| /guides/controls-guide | 2206 | 16 | 0.73% | 6.6 | 0.89% | 0.82 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 2133 | 8 | 0.38% | 6.4 | 0.89% | 0.42 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2088 | 38 | 1.82% | 8.4 | 0.89% | 2.05 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1525 | 12 | 0.79% | 7.0 | 0.89% | 0.89 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1447 | 25 | 1.73% | 6.9 | 0.89% | 1.94 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1317 | 7 | 0.53% | 6.4 | 0.89% | 0.60 | waterpark simulator panicking guests | — |
| /guides/layout-designer-planner-guide | 1029 | 35 | 3.40% | 11.3 | 0.74% | 4.59 | water park planner | — |
| /guides/co-op-multiplayer-guide | 1003 | 4 | 0.40% | 6.4 | 0.89% | 0.45 | waterpark simulator multiplayer | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 744 | 14 | 1.88% | 6.0 | 0.89% | 2.12 | waterpark bathroom | — |
| /guides/endgame-guide | 674 | 5 | 0.74% | 11.7 | 0.74% | 1.00 | waterpark simulator wonder attraction 6 prestige | — |
| /tier-list | 623 | 18 | 2.89% | 6.6 | 0.89% | 3.25 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 410 | 10 | 2.44% | 4.7 | 0.89% | 2.74 | waterpark simulator halloween event | — |
| /about | 109 | 0 | 0.00% | 11.3 | 0.74% | 0.00 | who made waterpark simulator | 改 title/description |

