# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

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

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（32.5%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/staff-management-guide | 0.84% | 98 | 37.76% | 5.3pt | — |
| /guides | 0.77% | 57 | 33.33% | 0.9pt | — |
| /guides/park-design-layout-guide | 3.78% | 117 | 32.48% | 0.0pt | — |
| /guides/repair-breakdown-golden-hammer-guide | 0.34% | 33 | 21.21% | -11.3pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/museum-questline-guide | 2.10% | 83 | 28.92% | -3.6pt | — |
| /guides/controls-guide | 0.44% | 19 | 47.37% | 14.9pt | 样本不足 |
| /guides/beginner-guide | 0.53% | 23 | 30.43% | -2.0pt | — |
| /guides/research-tree-guide | 1.50% | 26 | 30.77% | -1.7pt | — |

