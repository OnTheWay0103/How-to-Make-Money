# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1698 | 41 | 2.41% | 7.8 | 2.99% | 0.81 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 497 | 16 | 3.22% | 8.1 | 2.99% | 1.08 | the relic first guardian character creation | — |
| / | 478 | 14 | 2.93% | 13.1 | 2.93% | 1.00 | the relic first guardian | — |
| /guides/controls-settings-guide | 411 | 5 | 1.22% | 7.0 | 2.99% | 0.41 | the relic first guardian system requirements | 改 title/description |
| /guides/walkthrough | 401 | 17 | 4.24% | 14.1 | 2.93% | 1.45 | the relic first guardian walkthrough | — |
| /guides/all-bosses-list | 291 | 18 | 6.19% | 5.1 | 2.99% | 2.07 | the relic first guardian bosses | — |
| /guides/weapons-guide | 289 | 15 | 5.19% | 6.9 | 2.99% | 1.74 | the relic first guardian weapons | — |
| /guides/secret-areas | 163 | 5 | 3.07% | 17.4 | 2.93% | 1.05 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 145 | 4 | 2.76% | 7.8 | 2.99% | 0.92 | the relic first guardian difficulty settings | — |
| /tier-list | 142 | 6 | 4.23% | 8.0 | 2.99% | 1.41 | the relic first guardian wiki | — |
| /guides/artifacts-guide | 119 | 0 | 0.00% | 25.7 | — | — | gear relics | 样本不足 |
| /guides/combat-guide | 117 | 1 | 0.85% | 9.3 | 2.99% | 0.29 | how to start relic guardian | 改 title/description |
| /guides/resource-loot-guide | 106 | 0 | 0.00% | 16.3 | 2.93% | 0.00 | farm gold | 改 title/description |
| /guides/editions-preorder-guide | 102 | 0 | 0.00% | 13.6 | 2.93% | 0.00 | the relic: first guardian + dlc | 改 title/description |

