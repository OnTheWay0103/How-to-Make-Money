# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 6692 | 56 | 0.84% | 5.7 | 0.83% | 1.01 | waterpark simulator star employees | — |
| /guides | 4424 | 34 | 0.77% | 8.1 | 0.83% | 0.93 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2410 | 91 | 3.78% | 7.5 | 0.83% | 4.57 | water park layout designer | — |
| /guides/repair-breakdown-golden-hammer-guide | 2350 | 8 | 0.34% | 6.0 | 0.83% | 0.41 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2189 | 46 | 2.10% | 7.5 | 0.83% | 2.54 | waterpark simulator museum quests | — |
| /guides/controls-guide | 2066 | 9 | 0.44% | 6.3 | 0.83% | 0.53 | waterpark simulator magic wand | — |
| /guides/co-op-multiplayer-guide | 1715 | 4 | 0.23% | 6.9 | 0.83% | 0.28 | waterpark simulator multiplayer | 改 title/description |
| /guides/beginner-guide | 1700 | 9 | 0.53% | 7.0 | 0.83% | 0.64 | how to play waterpark simulator | — |
| /guides/research-tree-guide | 1403 | 21 | 1.50% | 6.3 | 0.83% | 1.81 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1322 | 9 | 0.68% | 6.1 | 0.83% | 0.82 | waterpark simulator panicking guests | — |
| /guides/toilets-bathrooms-mess-guide | 763 | 14 | 1.83% | 5.7 | 0.83% | 2.22 | for 100 guests | — |
| /tier-list | 600 | 9 | 1.50% | 7.3 | 0.83% | 1.81 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 363 | 3 | 0.83% | 5.3 | 0.83% | 1.00 | waterpark simulator halloween event | — |
| /guides/sauna-hot-tub-temperature-guide | 195 | 1 | 0.51% | 4.6 | 0.83% | 0.62 | maintenance workers | — |
| /about | 133 | 0 | 0.00% | 11.1 | — | — | who made waterpark simulator | 样本不足 |
| /guides/shelves-multistand-staff-guide | 116 | 2 | 1.72% | 5.4 | 0.83% | 2.09 | well it doesnt work | — |

