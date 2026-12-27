# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 6153 | 56 | 0.91% | 5.9 | 1.76% | 0.52 | waterpark simulator star employees | — |
| /guides | 5485 | 46 | 0.84% | 8.3 | 1.76% | 0.48 | waterpark simulator ticket machine | 改 title/description |
| /guides/park-design-layout-guide | 2520 | 92 | 3.65% | 8.0 | 1.76% | 2.07 | water park layout designer | — |
| /guides/repair-breakdown-golden-hammer-guide | 2261 | 9 | 0.40% | 6.3 | 1.76% | 0.23 | royal hammer waterpark simulator | 改 title/description |
| /guides/controls-guide | 2169 | 12 | 0.55% | 6.6 | 1.76% | 0.31 | waterpark simulator magic wand | 改 title/description |
| /guides/museum-questline-guide | 2155 | 42 | 1.95% | 8.3 | 1.76% | 1.10 | waterpark simulator museum quests | — |
| /guides/beginner-guide | 1636 | 12 | 0.73% | 7.0 | 1.76% | 0.42 | how to play waterpark simulator | 改 title/description |
| /guides/research-tree-guide | 1453 | 28 | 1.93% | 6.8 | 1.76% | 1.09 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 1338 | 7 | 0.52% | 6.3 | 1.76% | 0.30 | waterpark simulator panicking guests | 改 title/description |
| /guides/co-op-multiplayer-guide | 1301 | 4 | 0.31% | 6.5 | 1.76% | 0.17 | waterpark simulator multiplayer | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 762 | 14 | 1.84% | 5.9 | 1.76% | 1.04 | waterpark bathroom | — |
| /guides/endgame-guide | 691 | 5 | 0.72% | 11.4 | — | — | waterpark simulator wonder attraction 6 prestige | 样本不足 |
| /tier-list | 643 | 15 | 2.33% | 6.7 | 1.76% | 1.32 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 397 | 8 | 2.02% | 4.8 | 1.76% | 1.14 | waterpark simulator halloween event | — |
| /guides/sauna-hot-tub-temperature-guide | 170 | 3 | 1.76% | 4.0 | 1.76% | 1.00 | maintenance workers | — |
| /guides/shelves-multistand-staff-guide | 103 | 3 | 2.91% | 4.9 | 1.76% | 1.65 | well it doesnt work | — |

