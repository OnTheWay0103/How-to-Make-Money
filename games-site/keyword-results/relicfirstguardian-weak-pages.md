# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1977 | 49 | 2.48% | 7.2 | 2.80% | 0.89 | the relic: first guardian + dlc | — |
| / | 510 | 12 | 2.35% | 13.0 | 2.35% | 1.00 | the relic first guardian | — |
| /guides/builds-guide | 496 | 15 | 3.02% | 8.5 | 2.80% | 1.08 | the relic first guardian character creation | — |
| /guides/controls-settings-guide | 441 | 8 | 1.81% | 7.3 | 2.80% | 0.65 | the relic first guardian system requirements | — |
| /guides/walkthrough | 432 | 16 | 3.70% | 12.8 | 2.35% | 1.57 | the relic first guardian walkthrough | — |
| /guides/weapons-guide | 323 | 16 | 4.95% | 6.9 | 2.80% | 1.77 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 274 | 22 | 8.03% | 5.1 | 2.80% | 2.87 | the relic first guardian bosses | — |
| /guides/runes-guide | 186 | 3 | 1.61% | 9.9 | 2.80% | 0.58 | rune relic | — |
| /guides/secret-areas | 165 | 5 | 3.03% | 18.5 | 2.35% | 1.29 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 143 | 4 | 2.80% | 7.2 | 2.80% | 1.00 | the relic first guardian difficulty settings | — |
| /guides/resource-loot-guide | 135 | 0 | 0.00% | 15.8 | 2.35% | 0.00 | farm gold | 改 title/description |
| /tier-list | 134 | 6 | 4.48% | 8.0 | 2.80% | 1.60 | the relic first guardian wiki | — |
| /guides/artifacts-guide | 134 | 0 | 0.00% | 24.2 | — | — | gear relics | 样本不足 |
| /guides/combat-guide | 125 | 3 | 2.40% | 8.9 | 2.80% | 0.86 | how to start relic guardian | — |
| /guides/editions-preorder-guide | 106 | 0 | 0.00% | 14.1 | 2.35% | 0.00 | the relic: first guardian + dlc | 改 title/description |

