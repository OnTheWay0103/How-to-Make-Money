# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1786 | 44 | 2.46% | 7.6 | 2.66% | 0.92 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 495 | 13 | 2.63% | 8.3 | 2.66% | 0.99 | the relic first guardian character creation | — |
| / | 481 | 13 | 2.70% | 13.4 | 2.70% | 1.00 | the relic first guardian | — |
| /guides/controls-settings-guide | 421 | 5 | 1.19% | 7.0 | 2.66% | 0.45 | the relic first guardian system requirements | 改 title/description |
| /guides/walkthrough | 402 | 16 | 3.98% | 13.9 | 2.70% | 1.47 | the relic first guardian walkthrough | — |
| /guides/weapons-guide | 299 | 16 | 5.35% | 7.0 | 2.66% | 2.01 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 288 | 18 | 6.25% | 5.5 | 2.66% | 2.35 | the relic first guardian bosses | — |
| /guides/secret-areas | 174 | 6 | 3.45% | 17.5 | 2.70% | 1.28 | the relic first guardian journal locations | — |
| /tier-list | 150 | 7 | 4.67% | 8.0 | 2.66% | 1.75 | the relic first guardian wiki | — |
| /guides/difficulty-guide | 148 | 4 | 2.70% | 7.7 | 2.66% | 1.01 | the relic first guardian mods | — |
| /guides/artifacts-guide | 127 | 0 | 0.00% | 24.9 | — | — | gear relics | 样本不足 |
| /guides/combat-guide | 119 | 2 | 1.68% | 9.1 | 2.66% | 0.63 | how to start relic guardian | — |
| /guides/resource-loot-guide | 118 | 0 | 0.00% | 16.0 | 2.70% | 0.00 | farm gold | 改 title/description |
| /guides/editions-preorder-guide | 105 | 0 | 0.00% | 15.0 | 2.70% | 0.00 | the relic: first guardian + dlc | 改 title/description |

