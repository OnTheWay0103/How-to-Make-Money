# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1683 | 38 | 2.26% | 7.8 | 2.92% | 0.77 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 517 | 16 | 3.09% | 7.8 | 2.92% | 1.06 | the relic first guardian character creation | — |
| / | 478 | 14 | 2.93% | 13.1 | 2.52% | 1.16 | the relic first guardian | — |
| /guides/walkthrough | 410 | 18 | 4.39% | 13.9 | 2.52% | 1.75 | the relic first guardian walkthrough | — |
| /guides/controls-settings-guide | 402 | 5 | 1.24% | 7.1 | 2.92% | 0.43 | the relic first guardian system requirements | 改 title/description |
| /guides/weapons-guide | 293 | 17 | 5.80% | 7.0 | 2.92% | 1.99 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 285 | 18 | 6.32% | 5.2 | 2.92% | 2.16 | the relic first guardian bosses | — |
| /guides/secret-areas | 159 | 4 | 2.52% | 17.8 | 2.52% | 1.00 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 146 | 4 | 2.74% | 7.7 | 2.92% | 0.94 | the relic first guardian difficulty settings | — |
| /tier-list | 141 | 6 | 4.26% | 8.1 | 2.92% | 1.46 | the relic first guardian wiki | — |
| /guides/combat-guide | 119 | 1 | 0.84% | 9.3 | 2.92% | 0.29 | how to start relic guardian | 改 title/description |
| /guides/artifacts-guide | 118 | 0 | 0.00% | 25.6 | — | — | gear relics | 样本不足 |
| /guides/editions-preorder-guide | 102 | 0 | 0.00% | 13.6 | 2.52% | 0.00 | the relic: first guardian + dlc | 改 title/description |
| /guides/resource-loot-guide | 100 | 0 | 0.00% | 16.9 | 2.52% | 0.00 | the relic first guardian weapons | 改 title/description |

