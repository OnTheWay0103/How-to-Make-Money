# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5624 | 49 | 0.87% | 6.0 | 0.87% | 1.00 | waterpark simulator star employees | — |
| /guides | 5614 | 47 | 0.84% | 8.3 | 0.87% | 0.96 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2435 | 79 | 3.24% | 8.3 | 0.87% | 3.72 | water park layout designer | — |
| /guides/controls-guide | 2214 | 16 | 0.72% | 6.6 | 0.87% | 0.83 | waterpark simulator magic wand | — |
| /guides/repair-breakdown-golden-hammer-guide | 2097 | 8 | 0.38% | 6.4 | 0.87% | 0.44 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2010 | 34 | 1.69% | 8.5 | 0.87% | 1.94 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1521 | 13 | 0.85% | 7.0 | 0.87% | 0.98 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1404 | 25 | 1.78% | 6.9 | 0.87% | 2.04 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1307 | 6 | 0.46% | 6.4 | 0.87% | 0.53 | waterpark simulator panicking guests | — |
| /guides/layout-designer-planner-guide | 909 | 32 | 3.52% | 11.4 | — | — | water park planner | 样本不足 |
| /guides/co-op-multiplayer-guide | 831 | 3 | 0.36% | 6.4 | 0.87% | 0.41 | waterpark simulator multiplayer | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 762 | 14 | 1.84% | 6.0 | 0.87% | 2.11 | waterpark bathroom | — |
| /guides/endgame-guide | 669 | 5 | 0.75% | 11.8 | — | — | waterpark simulator wonder attraction 6 prestige | 样本不足 |
| /tier-list | 610 | 17 | 2.79% | 6.4 | 0.87% | 3.20 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 405 | 10 | 2.47% | 4.7 | 0.87% | 2.83 | waterpark simulator halloween event | — |

