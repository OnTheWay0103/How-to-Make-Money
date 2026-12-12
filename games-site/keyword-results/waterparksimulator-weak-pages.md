# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5388 | 62 | 1.15% | 6.0 | 1.01% | 1.14 | waterpark simulator star employees | — |
| /guides | 5326 | 46 | 0.86% | 8.4 | 1.01% | 0.86 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2243 | 75 | 3.34% | 8.5 | 1.01% | 3.32 | water park layout designer | — |
| /guides/controls-guide | 2064 | 18 | 0.87% | 6.7 | 1.01% | 0.86 | plunger gun waterpark simulator | — |
| /guides/museum-questline-guide | 1798 | 31 | 1.72% | 8.8 | 1.01% | 1.71 | waterpark simulator museum quests | — |
| /guides/repair-breakdown-golden-hammer-guide | 1737 | 8 | 0.46% | 6.5 | 1.01% | 0.46 | royal hammer waterpark simulator | 改 title/description |
| /guides/beginner-guide | 1458 | 13 | 0.89% | 7.1 | 1.01% | 0.88 | waterpark simulator push cheaters from your park | — |
| /guides/research-tree-guide | 1247 | 24 | 1.92% | 7.2 | 1.01% | 1.91 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1034 | 6 | 0.58% | 6.8 | 1.01% | 0.58 | waterpark simulator panicking guests | — |
| /guides/toilets-bathrooms-mess-guide | 694 | 7 | 1.01% | 6.2 | 1.01% | 1.00 | waterpark bathroom | — |
| /guides/endgame-guide | 638 | 4 | 0.63% | 11.9 | — | — | waterpark simulator roadmap | 样本不足 |
| /guides/layout-designer-planner-guide | 546 | 24 | 4.40% | 12.6 | — | — | water park layout designer | 样本不足 |
| /guides/co-op-multiplayer-guide | 527 | 3 | 0.57% | 6.7 | 1.01% | 0.56 | is waterpark simulator multiplayer | — |
| /tier-list | 491 | 13 | 2.65% | 6.9 | 1.01% | 2.62 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 365 | 13 | 3.56% | 4.6 | 1.01% | 3.53 | waterpark simulator halloween event | — |

