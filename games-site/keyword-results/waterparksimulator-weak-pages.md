# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 5296 | 67 | 1.27% | 5.6 | 0.95% | 1.33 | waterpark simulator star employees | — |
| /guides | 5105 | 51 | 1.00% | 7.5 | 0.95% | 1.05 | waterpark simulator ticket machine | — |
| /guides/park-design-layout-guide | 2091 | 68 | 3.25% | 7.9 | 0.95% | 3.43 | water park layout designer | — |
| /guides/controls-guide | 1948 | 17 | 0.87% | 6.0 | 0.95% | 0.92 | plunger gun waterpark simulator | — |
| /guides/museum-questline-guide | 1657 | 27 | 1.63% | 7.4 | 0.95% | 1.72 | waterpark simulator museum quests | — |
| /guides/repair-breakdown-golden-hammer-guide | 1623 | 10 | 0.62% | 6.1 | 0.95% | 0.65 | royal hammer waterpark simulator | — |
| /guides/beginner-guide | 1449 | 13 | 0.90% | 6.7 | 0.95% | 0.95 | waterpark simulator push cheaters from your park | — |
| /guides/research-tree-guide | 1140 | 28 | 2.46% | 6.3 | 0.95% | 2.59 | waterpark simulator research points farm | — |
| / | 919 | 24 | 2.61% | 8.3 | 0.95% | 2.75 | waterpark simulator wiki | — |
| /guides/visitor-problems-guide | 865 | 4 | 0.46% | 6.5 | 0.95% | 0.49 | waterpark simulator panicking guests | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 622 | 4 | 0.64% | 5.6 | 0.95% | 0.68 | waterpark bathroom | — |
| /guides/endgame-guide | 576 | 2 | 0.35% | 8.8 | 0.95% | 0.37 | waterpark simulator wonder attraction 6 prestige | 改 title/description |
| /tier-list | 433 | 11 | 2.54% | 5.8 | 0.95% | 2.68 | water park simulator wiki | — |
| /guides/co-op-multiplayer-guide | 413 | 2 | 0.48% | 6.7 | 0.95% | 0.51 | waterpark simulator multiplayer | — |

