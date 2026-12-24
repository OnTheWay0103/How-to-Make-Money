# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5987 | 55 | 0.92% | 5.9 | 1.79% | 0.51 | waterpark simulator star employees | — |
| /guides | 5587 | 50 | 0.89% | 8.3 | 1.79% | 0.50 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2539 | 89 | 3.51% | 8.1 | 1.79% | 1.96 | water park layout designer | — |
| /guides/controls-guide | 2171 | 14 | 0.64% | 6.6 | 1.79% | 0.36 | waterpark simulator magic wand | 改 title/description |
| /guides/repair-breakdown-golden-hammer-guide | 2157 | 9 | 0.42% | 6.3 | 1.79% | 0.23 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 2109 | 40 | 1.90% | 8.4 | 1.79% | 1.06 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1577 | 11 | 0.70% | 7.0 | 1.79% | 0.39 | how to play waterpark simulator | 改 title/description |
| /guides/research-tree-guide | 1451 | 27 | 1.86% | 6.8 | 1.79% | 1.04 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1344 | 6 | 0.45% | 6.3 | 1.79% | 0.25 | waterpark simulator panicking guests | 改 title/description |
| /guides/co-op-multiplayer-guide | 1171 | 4 | 0.34% | 6.6 | 1.79% | 0.19 | waterpark simulator multiplayer | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 751 | 14 | 1.86% | 5.9 | 1.79% | 1.04 | waterpark bathroom | — |
| /guides/endgame-guide | 681 | 5 | 0.73% | 11.7 | — | — | waterpark simulator wonder attraction 6 prestige | 样本不足 |
| /tier-list | 617 | 18 | 2.92% | 6.6 | 1.79% | 1.63 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 400 | 8 | 2.00% | 4.8 | 1.79% | 1.12 | waterpark simulator halloween event | — |
| /guides/sauna-hot-tub-temperature-guide | 168 | 3 | 1.79% | 4.0 | 1.79% | 1.00 | maintenance workers | — |
| /about | 122 | 0 | 0.00% | 11.1 | — | — | who made waterpark simulator | 样本不足 |
| /guides/shelves-multistand-staff-guide | 106 | 4 | 3.77% | 4.8 | 1.79% | 2.11 | waterpark simulator restock shelf | — |

