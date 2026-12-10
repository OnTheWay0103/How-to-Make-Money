# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5267 | 67 | 1.27% | 5.9 | 0.91% | 1.39 | waterpark simulator star employees | — |
| /guides | 5261 | 48 | 0.91% | 8.1 | 0.91% | 1.00 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2093 | 63 | 3.01% | 8.3 | 0.91% | 3.30 | water park layout designer | — |
| /guides/controls-guide | 1991 | 17 | 0.85% | 6.4 | 0.91% | 0.94 | plunger gun waterpark simulator | — |
| /guides/museum-questline-guide | 1736 | 27 | 1.56% | 8.5 | 0.91% | 1.70 | waterpark simulator museum quests | — |
| /guides/repair-breakdown-golden-hammer-guide | 1613 | 9 | 0.56% | 6.3 | 0.91% | 0.61 | royal hammer waterpark simulator | — |
| /guides/beginner-guide | 1429 | 13 | 0.91% | 6.9 | 0.91% | 1.00 | waterpark simulator push cheaters from your park | — |
| /guides/research-tree-guide | 1173 | 28 | 2.39% | 7.0 | 0.91% | 2.62 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 917 | 4 | 0.44% | 6.8 | 0.91% | 0.48 | waterpark simulator panicking guests | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 625 | 5 | 0.80% | 6.0 | 0.91% | 0.88 | waterpark bathroom | — |
| /guides/endgame-guide | 612 | 3 | 0.49% | 11.1 | — | — | waterpark simulator roadmap | 样本不足 |
| /guides/co-op-multiplayer-guide | 448 | 3 | 0.67% | 6.7 | 0.91% | 0.73 | waterpark simulator multiplayer | — |
| /tier-list | 432 | 11 | 2.55% | 6.1 | 0.91% | 2.79 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 415 | 17 | 4.10% | 4.4 | 0.91% | 4.49 | waterpark simulator halloween event | — |
| /guides/layout-designer-planner-guide | 393 | 18 | 4.58% | 11.5 | — | — | water park layout designer | 样本不足 |

