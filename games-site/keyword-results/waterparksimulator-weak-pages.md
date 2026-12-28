# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 6390 | 56 | 0.88% | 5.9 | 0.88% | 1.00 | waterpark simulator star employees | — |
| /guides | 5188 | 41 | 0.79% | 8.3 | 0.88% | 0.90 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2497 | 95 | 3.80% | 7.9 | 0.88% | 4.34 | water park layout designer | — |
| /guides/repair-breakdown-golden-hammer-guide | 2254 | 9 | 0.40% | 6.1 | 0.88% | 0.46 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2206 | 45 | 2.04% | 8.1 | 0.88% | 2.33 | waterpark simulator museum quests | — |
| /guides/controls-guide | 2154 | 10 | 0.46% | 6.5 | 0.88% | 0.53 | waterpark simulator magic wand | — |
| /guides/beginner-guide | 1675 | 9 | 0.54% | 7.0 | 0.88% | 0.61 | how to play waterpark simulator | — |
| /guides/co-op-multiplayer-guide | 1496 | 5 | 0.33% | 6.6 | 0.88% | 0.38 | waterpark simulator multiplayer | 改 title/description |
| /guides/research-tree-guide | 1470 | 28 | 1.90% | 6.5 | 0.88% | 2.17 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1331 | 7 | 0.53% | 6.3 | 0.88% | 0.60 | waterpark simulator panicking guests | — |
| /guides/toilets-bathrooms-mess-guide | 744 | 13 | 1.75% | 5.7 | 0.88% | 1.99 | waterpark bathroom | — |
| /guides/endgame-guide | 674 | 5 | 0.74% | 11.4 | — | — | waterpark simulator wonder attraction 6 prestige | 样本不足 |
| /tier-list | 632 | 14 | 2.22% | 6.9 | 0.88% | 2.53 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 382 | 7 | 1.83% | 5.0 | 0.88% | 2.09 | waterpark simulator halloween event | — |
| /guides/sauna-hot-tub-temperature-guide | 182 | 1 | 0.55% | 4.4 | 0.88% | 0.63 | maintenance workers | — |
| /guides/shelves-multistand-staff-guide | 105 | 3 | 2.86% | 5.2 | 0.88% | 3.26 | well it doesnt work | — |

