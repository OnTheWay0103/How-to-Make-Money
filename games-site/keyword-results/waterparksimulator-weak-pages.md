# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5386 | 61 | 1.13% | 6.0 | 1.04% | 1.08 | waterpark simulator star employees | — |
| /guides | 5332 | 47 | 0.88% | 8.3 | 1.04% | 0.84 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2188 | 73 | 3.34% | 8.4 | 1.04% | 3.19 | water park layout designer | — |
| /guides/controls-guide | 2063 | 18 | 0.87% | 6.7 | 1.04% | 0.84 | plunger gun waterpark simulator | — |
| /guides/museum-questline-guide | 1775 | 29 | 1.63% | 8.8 | 1.04% | 1.56 | waterpark simulator museum quests | — |
| /guides/repair-breakdown-golden-hammer-guide | 1732 | 8 | 0.46% | 6.5 | 1.04% | 0.44 | royal hammer waterpark simulator | 改 title/description |
| /guides/beginner-guide | 1464 | 14 | 0.96% | 7.1 | 1.04% | 0.92 | waterpark simulator push cheaters from your park | — |
| /guides/research-tree-guide | 1241 | 27 | 2.18% | 7.2 | 1.04% | 2.08 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 995 | 6 | 0.60% | 6.8 | 1.04% | 0.58 | waterpark simulator panicking guests | — |
| /guides/toilets-bathrooms-mess-guide | 675 | 6 | 0.89% | 6.2 | 1.04% | 0.85 | waterpark bathroom | — |
| /guides/endgame-guide | 624 | 4 | 0.64% | 12.0 | — | — | waterpark simulator roadmap | 样本不足 |
| /guides/layout-designer-planner-guide | 506 | 24 | 4.74% | 11.9 | — | — | water park layout designer | 样本不足 |
| /guides/co-op-multiplayer-guide | 504 | 3 | 0.60% | 6.8 | 1.04% | 0.57 | is waterpark simulator multiplayer | — |
| /tier-list | 472 | 12 | 2.54% | 6.9 | 1.04% | 2.43 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 369 | 14 | 3.79% | 4.6 | 1.04% | 3.63 | waterpark simulator halloween event | — |
| /guides/shelves-multistand-staff-guide | 100 | 3 | 3.00% | 4.5 | 1.04% | 2.87 | waterpark simulator restock shelf | — |

