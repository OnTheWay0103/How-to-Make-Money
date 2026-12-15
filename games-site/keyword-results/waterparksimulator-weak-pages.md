# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5388 | 59 | 1.10% | 6.0 | 0.97% | 1.13 | waterpark simulator star employees | — |
| /guides | 5285 | 39 | 0.74% | 8.4 | 0.97% | 0.76 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2289 | 78 | 3.41% | 8.5 | 0.97% | 3.51 | water park layout designer | — |
| /guides/controls-guide | 2150 | 19 | 0.88% | 6.6 | 0.97% | 0.91 | plunger gun waterpark simulator | — |
| /guides/repair-breakdown-golden-hammer-guide | 1852 | 7 | 0.38% | 6.4 | 0.97% | 0.39 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 1819 | 30 | 1.65% | 8.8 | 0.97% | 1.70 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1455 | 11 | 0.76% | 7.1 | 0.97% | 0.78 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1287 | 23 | 1.79% | 7.1 | 0.97% | 1.84 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1114 | 5 | 0.45% | 6.6 | 0.97% | 0.46 | waterpark simulator panicking guests | 改 title/description |
| / | 974 | 25 | 2.57% | 11.1 | 2.57% | 1.00 | waterpark simulator wiki | — |
| /guides/toilets-bathrooms-mess-guide | 722 | 7 | 0.97% | 6.2 | 0.97% | 1.00 | waterpark bathroom | — |
| /guides/endgame-guide | 657 | 4 | 0.61% | 11.7 | 2.57% | 0.24 | waterpark simulator roadmap | 改 title/description |
| /guides/layout-designer-planner-guide | 614 | 28 | 4.56% | 12.4 | 2.57% | 1.78 | water park planner | — |
| /guides/co-op-multiplayer-guide | 611 | 3 | 0.49% | 6.7 | 0.97% | 0.51 | waterpark simulator multiplayer | — |
| /tier-list | 516 | 13 | 2.52% | 6.8 | 0.97% | 2.60 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 362 | 13 | 3.59% | 4.6 | 0.97% | 3.70 | waterpark simulator halloween event | — |

