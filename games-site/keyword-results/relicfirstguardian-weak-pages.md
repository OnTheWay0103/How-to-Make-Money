# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 2073 | 52 | 2.51% | 6.2 | 3.37% | 0.74 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 494 | 17 | 3.44% | 7.8 | 3.37% | 1.02 | the relic first guardian character creation | — |
| / | 461 | 12 | 2.60% | 11.5 | 1.67% | 1.56 | the relic first guardian | — |
| /guides/controls-settings-guide | 426 | 8 | 1.88% | 6.7 | 3.37% | 0.56 | the relic first guardian system requirements | — |
| /guides/walkthrough | 413 | 16 | 3.87% | 9.2 | 3.37% | 1.15 | the relic first guardian walkthrough | — |
| /guides/weapons-guide | 389 | 19 | 4.88% | 6.6 | 3.37% | 1.45 | the relic first guardian weapon | — |
| /guides/all-bosses-list | 288 | 22 | 7.64% | 5.8 | 3.37% | 2.27 | the relic first guardian bosses | — |
| /guides/upgrade-system | 207 | 2 | 0.97% | 9.3 | 3.37% | 0.29 | the relic first guardian wiki | 改 title/description |
| /guides/runes-guide | 181 | 2 | 1.10% | 8.6 | 3.37% | 0.33 | the relic first guardian wiki | 改 title/description |
| /guides/difficulty-guide | 178 | 6 | 3.37% | 5.9 | 3.37% | 1.00 | the relic first guardian difficulty settings | — |
| /guides/secret-areas | 161 | 4 | 2.48% | 15.8 | 1.67% | 1.49 | the relic first guardian journal locations | — |
| /guides/artifacts-guide | 139 | 0 | 0.00% | 22.3 | — | — | gear relics | 样本不足 |
| /guides/resource-loot-guide | 137 | 0 | 0.00% | 13.5 | 1.67% | 0.00 | farm gold | 改 title/description |
| /guides/combat-guide | 132 | 3 | 2.27% | 8.6 | 3.37% | 0.67 | the relic first guardian wiki | — |
| /tier-list | 119 | 7 | 5.88% | 6.9 | 3.37% | 1.75 | the relic first guardian wiki | — |
| /guides/editions-preorder-guide | 118 | 1 | 0.85% | 11.8 | 1.67% | 0.51 | the relic: first guardian + dlc | — |

