# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1641 | 38 | 2.32% | 7.8 | 3.43% | 0.67 | the relic first guardian walkthrough | — |
| /guides/builds-guide | 492 | 12 | 2.44% | 7.4 | 3.43% | 0.71 | the relic first guardian character creation | — |
| /guides/walkthrough | 485 | 17 | 3.51% | 12.3 | 3.11% | 1.13 | the relic first guardian walkthrough | — |
| / | 437 | 14 | 3.20% | 13.1 | 3.11% | 1.03 | the relic first guardian | — |
| /guides/all-bosses-list | 336 | 20 | 5.95% | 5.3 | 3.43% | 1.73 | the relic first guardian boss list | — |
| /guides/controls-settings-guide | 332 | 6 | 1.81% | 7.6 | 3.43% | 0.53 | the relic first guardian system requirements | — |
| /guides/weapons-guide | 329 | 16 | 4.86% | 6.5 | 3.43% | 1.42 | the relic first guardian weapons | — |
| /guides/difficulty-guide | 203 | 10 | 4.93% | 6.6 | 3.43% | 1.43 | the relic first guardian difficulty settings | — |
| /guides/upgrade-system | 185 | 3 | 1.62% | 11.3 | 3.11% | 0.52 | relic shard | — |
| /guides/secret-areas | 161 | 5 | 3.11% | 15.8 | 3.11% | 1.00 | the relic first guardian wiki | — |
| /tier-list | 158 | 7 | 4.43% | 7.9 | 3.43% | 1.29 | the relic first guardian wiki | — |
| /guides/editions-preorder-guide | 114 | 0 | 0.00% | 12.0 | 3.11% | 0.00 | the relic: first guardian + dlc | 改 title/description |
| /guides/combat-guide | 113 | 0 | 0.00% | 9.2 | 3.43% | 0.00 | how to start relic guardian | 改 title/description |
| /guides/artifacts-guide | 102 | 0 | 0.00% | 23.7 | — | — | gear relics | 样本不足 |

