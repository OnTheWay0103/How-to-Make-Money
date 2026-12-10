# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 2074 | 53 | 2.56% | 6.8 | 2.99% | 0.85 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 499 | 17 | 3.41% | 8.1 | 2.99% | 1.14 | the relic first guardian character creation | — |
| / | 498 | 12 | 2.41% | 13.1 | 2.41% | 1.00 | the relic first guardian | — |
| /guides/controls-settings-guide | 437 | 7 | 1.60% | 7.3 | 2.99% | 0.54 | the relic first guardian system requirements | — |
| /guides/walkthrough | 422 | 15 | 3.55% | 11.1 | 2.41% | 1.48 | the relic first guardian walkthrough | — |
| /guides/weapons-guide | 370 | 18 | 4.86% | 6.6 | 2.99% | 1.62 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 273 | 24 | 8.79% | 5.7 | 2.99% | 2.94 | the relic first guardian bosses | — |
| /guides/runes-guide | 183 | 3 | 1.64% | 9.1 | 2.99% | 0.55 | the relic first guardian wiki | — |
| /guides/difficulty-guide | 167 | 5 | 2.99% | 7.0 | 2.99% | 1.00 | the relic first guardian difficulty settings | — |
| /guides/secret-areas | 160 | 5 | 3.13% | 16.9 | 2.41% | 1.30 | the relic first guardian journal locations | — |
| /guides/resource-loot-guide | 143 | 0 | 0.00% | 14.6 | 2.41% | 0.00 | farm gold | 改 title/description |
| /guides/artifacts-guide | 140 | 0 | 0.00% | 23.7 | — | — | gear relics | 样本不足 |
| /guides/combat-guide | 128 | 3 | 2.34% | 9.3 | 2.99% | 0.78 | the relic first guardian wiki | — |
| /tier-list | 125 | 7 | 5.60% | 7.5 | 2.99% | 1.87 | the relic first guardian wiki | — |
| /guides/editions-preorder-guide | 113 | 0 | 0.00% | 12.1 | 2.41% | 0.00 | the relic: first guardian + dlc | 改 title/description |

