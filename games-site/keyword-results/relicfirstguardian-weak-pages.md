# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 2158 | 52 | 2.41% | 6.2 | 3.15% | 0.76 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 539 | 17 | 3.15% | 7.7 | 3.15% | 1.00 | the relic first guardian character creation | — |
| / | 468 | 12 | 2.56% | 11.4 | 1.63% | 1.58 | the relic first guardian | — |
| /guides/controls-settings-guide | 444 | 8 | 1.80% | 6.6 | 3.15% | 0.57 | the relic first guardian system requirements | — |
| /guides/walkthrough | 425 | 16 | 3.76% | 9.1 | 3.15% | 1.19 | the relic first guardian walkthrough | — |
| /guides/weapons-guide | 398 | 19 | 4.77% | 6.5 | 3.15% | 1.51 | the relic first guardian weapon | — |
| /guides/all-bosses-list | 290 | 22 | 7.59% | 5.8 | 3.15% | 2.41 | the relic first guardian bosses | — |
| /guides/upgrade-system | 232 | 3 | 1.29% | 8.8 | 3.15% | 0.41 | the relic first guardian wiki | 改 title/description |
| /guides/runes-guide | 196 | 2 | 1.02% | 8.4 | 3.15% | 0.32 | the relic first guardian wiki | 改 title/description |
| /guides/difficulty-guide | 183 | 6 | 3.28% | 5.9 | 3.15% | 1.04 | the relic first guardian difficulty settings | — |
| /guides/secret-areas | 165 | 4 | 2.42% | 15.6 | 1.63% | 1.49 | the relic first guardian journal locations | — |
| /guides/artifacts-guide | 144 | 0 | 0.00% | 21.7 | — | — | gear relics | 样本不足 |
| /guides/resource-loot-guide | 141 | 0 | 0.00% | 13.3 | 1.63% | 0.00 | farm gold | 改 title/description |
| /guides/combat-guide | 139 | 3 | 2.16% | 8.4 | 3.15% | 0.68 | the relic first guardian wiki | — |
| /tier-list | 124 | 8 | 6.45% | 6.8 | 3.15% | 2.05 | the relic first guardian wiki | — |
| /guides/editions-preorder-guide | 121 | 1 | 0.83% | 11.8 | 1.63% | 0.51 | the relic: first guardian + dlc | — |

