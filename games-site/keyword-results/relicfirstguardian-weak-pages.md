# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 2048 | 50 | 2.44% | 7.0 | 2.55% | 0.96 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 513 | 17 | 3.31% | 8.2 | 2.55% | 1.30 | the relic first guardian character creation | — |
| / | 507 | 11 | 2.17% | 13.1 | 2.17% | 1.00 | the relic first guardian | — |
| /guides/walkthrough | 443 | 15 | 3.39% | 12.1 | 2.17% | 1.56 | the relic first guardian walkthrough | — |
| /guides/controls-settings-guide | 441 | 8 | 1.81% | 7.4 | 2.55% | 0.71 | the relic first guardian system requirements | — |
| /guides/weapons-guide | 359 | 17 | 4.74% | 6.7 | 2.55% | 1.86 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 256 | 21 | 8.20% | 5.4 | 2.55% | 3.22 | the relic first guardian bosses | — |
| /guides/upgrade-system | 210 | 3 | 1.43% | 9.8 | 2.55% | 0.56 | the relic first guardian wiki | — |
| /guides/runes-guide | 188 | 3 | 1.60% | 9.4 | 2.55% | 0.63 | rune relic | — |
| /guides/secret-areas | 164 | 5 | 3.05% | 16.6 | 2.17% | 1.41 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 151 | 4 | 2.65% | 6.7 | 2.55% | 1.04 | the relic first guardian difficulty settings | — |
| /guides/resource-loot-guide | 135 | 0 | 0.00% | 15.4 | 2.17% | 0.00 | farm gold | 改 title/description |
| /guides/artifacts-guide | 132 | 0 | 0.00% | 23.9 | — | — | gear relics | 样本不足 |
| /tier-list | 128 | 6 | 4.69% | 7.4 | 2.55% | 1.84 | the relic first guardian wiki | — |
| /guides/combat-guide | 123 | 3 | 2.44% | 9.1 | 2.55% | 0.96 | how to start relic guardian | — |
| /guides/editions-preorder-guide | 108 | 0 | 0.00% | 12.9 | 2.17% | 0.00 | the relic: first guardian + dlc | 改 title/description |

