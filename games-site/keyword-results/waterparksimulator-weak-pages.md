# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5680 | 50 | 0.88% | 6.0 | 0.89% | 0.99 | waterpark simulator star employees | — |
| /guides | 5627 | 50 | 0.89% | 8.3 | 0.89% | 1.00 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2496 | 81 | 3.25% | 8.3 | 0.89% | 3.65 | water park layout designer | — |
| /guides/controls-guide | 2209 | 17 | 0.77% | 6.6 | 0.89% | 0.87 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 2083 | 8 | 0.38% | 6.4 | 0.89% | 0.43 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2037 | 35 | 1.72% | 8.5 | 0.89% | 1.93 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1535 | 13 | 0.85% | 7.1 | 0.89% | 0.95 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1428 | 26 | 1.82% | 6.9 | 0.89% | 2.05 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1304 | 6 | 0.46% | 6.4 | 0.89% | 0.52 | waterpark simulator panicking guests | — |
| /guides/layout-designer-planner-guide | 980 | 33 | 3.37% | 11.4 | 0.74% | 4.53 | water park planner | — |
| /guides/co-op-multiplayer-guide | 910 | 4 | 0.44% | 6.4 | 0.89% | 0.49 | is waterpark simulator multiplayer | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 759 | 14 | 1.84% | 6.0 | 0.89% | 2.08 | waterpark bathroom | — |
| /guides/endgame-guide | 673 | 5 | 0.74% | 11.7 | 0.74% | 1.00 | waterpark simulator wonder attraction 6 prestige | — |
| /tier-list | 619 | 17 | 2.75% | 6.5 | 0.89% | 3.09 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 409 | 10 | 2.44% | 4.7 | 0.89% | 2.75 | waterpark simulator halloween event | — |
| /about | 103 | 0 | 0.00% | 11.4 | 0.74% | 0.00 | who made waterpark simulator | 改 title/description |

