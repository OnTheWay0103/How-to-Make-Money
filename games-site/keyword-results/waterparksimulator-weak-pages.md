# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5388 | 61 | 1.13% | 6.0 | 0.98% | 1.15 | waterpark simulator star employees | — |
| /guides | 5280 | 43 | 0.81% | 8.4 | 0.98% | 0.83 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2241 | 76 | 3.39% | 8.5 | 0.98% | 3.45 | water park layout designer | — |
| /guides/controls-guide | 2089 | 18 | 0.86% | 6.6 | 0.98% | 0.88 | plunger gun waterpark simulator | — |
| /guides/repair-breakdown-golden-hammer-guide | 1795 | 8 | 0.45% | 6.4 | 0.98% | 0.45 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 1783 | 30 | 1.68% | 8.8 | 0.98% | 1.71 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1460 | 13 | 0.89% | 7.1 | 0.98% | 0.91 | waterpark simulator push cheaters from your park | — |
| /guides/research-tree-guide | 1264 | 23 | 1.82% | 7.1 | 0.98% | 1.85 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1068 | 6 | 0.56% | 6.7 | 0.98% | 0.57 | waterpark simulator panicking guests | — |
| /guides/toilets-bathrooms-mess-guide | 713 | 7 | 0.98% | 6.2 | 0.98% | 1.00 | waterpark bathroom | — |
| /guides/endgame-guide | 644 | 4 | 0.62% | 11.9 | — | — | waterpark simulator roadmap | 样本不足 |
| /guides/layout-designer-planner-guide | 571 | 24 | 4.20% | 12.7 | — | — | water park planner | 样本不足 |
| /guides/co-op-multiplayer-guide | 560 | 3 | 0.54% | 6.7 | 0.98% | 0.55 | is waterpark simulator multiplayer | — |
| /tier-list | 505 | 13 | 2.57% | 6.9 | 0.98% | 2.62 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 365 | 13 | 3.56% | 4.6 | 0.98% | 3.63 | waterpark simulator halloween event | — |

