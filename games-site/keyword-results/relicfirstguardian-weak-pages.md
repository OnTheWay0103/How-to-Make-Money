# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 2037 | 48 | 2.36% | 7.1 | 2.40% | 0.98 | the relic: first guardian + dlc | — |
| / | 506 | 12 | 2.37% | 12.9 | 2.72% | 0.87 | the relic first guardian | — |
| /guides/builds-guide | 500 | 15 | 3.00% | 8.5 | 2.40% | 1.25 | the relic first guardian character creation | — |
| /guides/walkthrough | 445 | 15 | 3.37% | 12.4 | 2.72% | 1.24 | the relic first guardian walkthrough | — |
| /guides/controls-settings-guide | 438 | 8 | 1.83% | 7.3 | 2.40% | 0.76 | the relic first guardian system requirements | — |
| /guides/weapons-guide | 347 | 17 | 4.90% | 6.9 | 2.40% | 2.04 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 279 | 22 | 7.89% | 5.3 | 2.40% | 3.29 | the relic first guardian bosses | — |
| /guides/runes-guide | 195 | 3 | 1.54% | 9.6 | 2.40% | 0.64 | rune relic | — |
| /guides/secret-areas | 163 | 5 | 3.07% | 17.7 | 2.72% | 1.13 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 145 | 2 | 1.38% | 7.1 | 2.40% | 0.57 | the relic first guardian difficulty settings | — |
| /guides/resource-loot-guide | 136 | 0 | 0.00% | 15.6 | 2.72% | 0.00 | farm gold | 改 title/description |
| /guides/artifacts-guide | 132 | 0 | 0.00% | 23.8 | — | — | gear relics | 样本不足 |
| /tier-list | 131 | 7 | 5.34% | 7.6 | 2.40% | 2.23 | the relic first guardian wiki | — |
| /guides/combat-guide | 125 | 3 | 2.40% | 9.1 | 2.40% | 1.00 | how to start relic guardian | — |

