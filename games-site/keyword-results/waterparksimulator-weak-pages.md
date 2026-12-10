# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 5334 | 48 | 0.90% | 8.3 | 1.08% | 0.84 | waterpark simulator ticket machine | — |
| /guides/staff-management-guide | 5309 | 64 | 1.21% | 6.0 | 1.08% | 1.12 | waterpark simulator star employees | — |
| /guides/park-design-layout-guide | 2133 | 67 | 3.14% | 8.4 | 1.08% | 2.92 | water park layout designer | — |
| /guides/controls-guide | 2022 | 18 | 0.89% | 6.7 | 1.08% | 0.83 | plunger gun waterpark simulator | — |
| /guides/museum-questline-guide | 1786 | 29 | 1.62% | 8.7 | 1.08% | 1.51 | waterpark simulator museum quests | — |
| /guides/repair-breakdown-golden-hammer-guide | 1692 | 8 | 0.47% | 6.4 | 1.08% | 0.44 | royal hammer waterpark simulator | 改 title/description |
| /guides/beginner-guide | 1450 | 13 | 0.90% | 7.1 | 1.08% | 0.83 | waterpark simulator push cheaters from your park | — |
| /guides/research-tree-guide | 1211 | 27 | 2.23% | 7.0 | 1.08% | 2.07 | waterpark simulator research points farm | — |
| /guides/visitor-problems-guide | 964 | 4 | 0.41% | 6.9 | 1.08% | 0.39 | waterpark simulator panicking guests | 改 title/description |
| /guides/toilets-bathrooms-mess-guide | 650 | 7 | 1.08% | 6.1 | 1.08% | 1.00 | waterpark bathroom | — |
| /guides/endgame-guide | 629 | 4 | 0.64% | 11.9 | — | — | waterpark simulator roadmap | 样本不足 |
| /guides/co-op-multiplayer-guide | 476 | 3 | 0.63% | 6.7 | 1.08% | 0.59 | waterpark simulator multiplayer | — |
| /guides/layout-designer-planner-guide | 463 | 21 | 4.54% | 12.1 | — | — | water park layout designer | 样本不足 |
| /tier-list | 451 | 12 | 2.66% | 6.8 | 1.08% | 2.47 | water park simulator wiki | — |
| /guides/halloween-event-candy-guide | 388 | 16 | 4.12% | 4.6 | 1.08% | 3.83 | waterpark simulator halloween event | — |

