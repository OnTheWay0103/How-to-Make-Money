# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5098 | 64 | 1.26% | 5.6 | 0.96% | 1.31 | waterpark simulator star employees | — |
| /guides | 4961 | 49 | 0.99% | 7.5 | 0.96% | 1.03 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2020 | 66 | 3.27% | 8.0 | 0.96% | 3.41 | water park layout designer | — |
| /guides/controls-guide | 1916 | 17 | 0.89% | 6.0 | 0.96% | 0.93 | plunger gun waterpark simulator | — |
| /guides/museum-questline-guide | 1601 | 24 | 1.50% | 7.5 | 0.96% | 1.57 | waterpark simulator museum quests | — |
| /guides/repair-breakdown-golden-hammer-guide | 1582 | 10 | 0.63% | 6.2 | 0.96% | 0.66 | royal hammer waterpark simulator | — |
| /guides/beginner-guide | 1403 | 13 | 0.93% | 6.7 | 0.96% | 0.97 | waterpark simulator push cheaters from your park | — |
| /guides/research-tree-guide | 1112 | 26 | 2.34% | 6.3 | 0.96% | 2.44 | waterpark simulator research points farm | — |
| / | 893 | 21 | 2.35% | 8.4 | 0.96% | 2.46 | waterpark simulator wiki | — |
| /guides/visitor-problems-guide | 861 | 4 | 0.46% | 6.5 | 0.96% | 0.49 | waterpark simulator panicking guests | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 606 | 4 | 0.66% | 5.6 | 0.96% | 0.69 | waterpark bathroom | — |
| /guides/endgame-guide | 563 | 2 | 0.36% | 8.9 | 0.96% | 0.37 | waterpark simulator wonder attraction 6 prestige | 改 title/description |
| /tier-list | 420 | 11 | 2.62% | 5.8 | 0.96% | 2.74 | water park simulator wiki | — |
| /guides/co-op-multiplayer-guide | 412 | 2 | 0.49% | 6.7 | 0.96% | 0.51 | waterpark simulator multiplayer | — |

