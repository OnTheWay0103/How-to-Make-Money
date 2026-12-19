# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1729 | 42 | 2.43% | 7.7 | 2.89% | 0.84 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 489 | 15 | 3.07% | 8.3 | 2.89% | 1.06 | the relic first guardian character creation | — |
| / | 476 | 15 | 3.15% | 13.2 | 2.96% | 1.07 | the relic first guardian | — |
| /guides/controls-settings-guide | 417 | 5 | 1.20% | 7.0 | 2.89% | 0.42 | the relic first guardian system requirements | 改 title/description |
| /guides/walkthrough | 391 | 17 | 4.35% | 14.3 | 2.96% | 1.47 | the relic first guardian walkthrough | — |
| /guides/all-bosses-list | 289 | 17 | 5.88% | 5.1 | 2.89% | 2.04 | the relic first guardian bosses | — |
| /guides/weapons-guide | 286 | 15 | 5.24% | 6.9 | 2.89% | 1.82 | the relic first guardian weapons | — |
| /guides/secret-areas | 169 | 5 | 2.96% | 17.1 | 2.96% | 1.00 | the relic first guardian journal locations | — |
| /tier-list | 148 | 6 | 4.05% | 8.0 | 2.89% | 1.41 | the relic first guardian wiki | — |
| /guides/difficulty-guide | 148 | 4 | 2.70% | 7.7 | 2.89% | 0.94 | the relic first guardian difficulty settings | — |
| /guides/artifacts-guide | 122 | 0 | 0.00% | 25.2 | — | — | gear relics | 样本不足 |
| /guides/combat-guide | 117 | 1 | 0.85% | 9.2 | 2.89% | 0.30 | how to start relic guardian | 改 title/description |
| /guides/resource-loot-guide | 112 | 0 | 0.00% | 15.8 | 2.96% | 0.00 | farm gold | 改 title/description |
| /guides/editions-preorder-guide | 106 | 0 | 0.00% | 14.7 | 2.96% | 0.00 | the relic: first guardian + dlc | 改 title/description |

