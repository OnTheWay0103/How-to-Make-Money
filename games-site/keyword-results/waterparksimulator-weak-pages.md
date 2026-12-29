# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 6539 | 55 | 0.84% | 5.9 | 0.84% | 1.00 | waterpark simulator star employees | — |
| /guides | 4980 | 40 | 0.80% | 8.3 | 0.84% | 0.95 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2491 | 97 | 3.89% | 7.9 | 0.84% | 4.63 | water park layout designer | — |
| /guides/repair-breakdown-golden-hammer-guide | 2283 | 8 | 0.35% | 6.1 | 0.84% | 0.42 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2203 | 44 | 2.00% | 8.0 | 0.84% | 2.37 | waterpark simulator museum quests | — |
| /guides/controls-guide | 2157 | 11 | 0.51% | 6.5 | 0.84% | 0.61 | waterpark simulator magic wand | — |
| /guides/beginner-guide | 1696 | 10 | 0.59% | 7.0 | 0.84% | 0.70 | how to play waterpark simulator | — |
| /guides/co-op-multiplayer-guide | 1559 | 5 | 0.32% | 6.7 | 0.84% | 0.38 | waterpark simulator multiplayer | 改 title/description |
| /guides/research-tree-guide | 1460 | 26 | 1.78% | 6.5 | 0.84% | 2.12 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1339 | 8 | 0.60% | 6.2 | 0.84% | 0.71 | waterpark simulator panicking guests | — |
| /guides/toilets-bathrooms-mess-guide | 753 | 13 | 1.73% | 5.6 | 0.84% | 2.05 | for 100 guests | — |
| /guides/endgame-guide | 671 | 4 | 0.60% | 11.4 | — | — | waterpark simulator wonder attraction 6 prestige | 样本不足 |
| /tier-list | 616 | 12 | 1.95% | 7.0 | 0.84% | 2.32 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 375 | 4 | 1.07% | 5.1 | 0.84% | 1.27 | waterpark simulator halloween event | — |
| /guides/sauna-hot-tub-temperature-guide | 188 | 1 | 0.53% | 4.4 | 0.84% | 0.63 | maintenance workers | — |
| /guides/shelves-multistand-staff-guide | 110 | 3 | 2.73% | 5.2 | 0.84% | 3.24 | well it doesnt work | — |

