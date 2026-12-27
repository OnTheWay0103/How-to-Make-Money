# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 6244 | 54 | 0.86% | 5.9 | 0.86% | 1.00 | waterpark simulator star employees | — |
| /guides | 5353 | 43 | 0.80% | 8.3 | 0.86% | 0.93 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2500 | 94 | 3.76% | 7.9 | 0.86% | 4.35 | water park layout designer | — |
| /guides/repair-breakdown-golden-hammer-guide | 2268 | 9 | 0.40% | 6.2 | 0.86% | 0.46 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2184 | 44 | 2.01% | 8.2 | 0.86% | 2.33 | waterpark simulator museum quests | — |
| /guides/controls-guide | 2148 | 11 | 0.51% | 6.6 | 0.86% | 0.59 | waterpark simulator magic wand | — |
| /guides/beginner-guide | 1656 | 11 | 0.66% | 7.0 | 0.86% | 0.77 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1448 | 28 | 1.93% | 6.6 | 0.86% | 2.24 | waterpark simulator research points farm | — |
| /guides/co-op-multiplayer-guide | 1396 | 5 | 0.36% | 6.6 | 0.86% | 0.41 | waterpark simulator multiplayer | 改 title/description |
| /guides/visitor-problems-guide | 1322 | 7 | 0.53% | 6.3 | 0.86% | 0.61 | waterpark simulator panicking guests | — |
| /guides/toilets-bathrooms-mess-guide | 752 | 14 | 1.86% | 5.7 | 0.86% | 2.15 | waterpark bathroom | — |
| /guides/endgame-guide | 680 | 5 | 0.74% | 11.4 | — | — | waterpark simulator wonder attraction 6 prestige | 样本不足 |
| /tier-list | 639 | 15 | 2.35% | 6.7 | 0.86% | 2.71 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 381 | 8 | 2.10% | 4.9 | 0.86% | 2.43 | waterpark simulator halloween event | — |
| /guides/sauna-hot-tub-temperature-guide | 165 | 1 | 0.61% | 4.2 | 0.86% | 0.70 | maintenance workers | — |
| /guides/shelves-multistand-staff-guide | 105 | 3 | 2.86% | 5.0 | 0.86% | 3.30 | well it doesnt work | — |

