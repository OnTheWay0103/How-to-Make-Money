# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1660 | 38 | 2.29% | 7.8 | 2.91% | 0.79 | the relic first guardian walkthrough | — |
| /guides/builds-guide | 517 | 13 | 2.51% | 7.3 | 2.91% | 0.87 | the relic first guardian character creation | — |
| /guides/walkthrough | 465 | 16 | 3.44% | 12.9 | 2.94% | 1.17 | the relic first guardian walkthrough | — |
| / | 442 | 13 | 2.94% | 13.3 | 2.94% | 1.00 | the relic first guardian | — |
| /guides/controls-settings-guide | 352 | 5 | 1.42% | 7.6 | 2.91% | 0.49 | the relic first guardian system requirements | 改 title/description |
| /guides/all-bosses-list | 350 | 21 | 6.00% | 5.2 | 2.91% | 2.06 | the relic first guardian bosses | — |
| /guides/weapons-guide | 323 | 16 | 4.95% | 6.5 | 2.91% | 1.70 | the relic first guardian weapons | — |
| /guides/upgrade-system | 190 | 3 | 1.58% | 11.0 | 2.94% | 0.54 | relic shard | — |
| /guides/difficulty-guide | 182 | 6 | 3.30% | 7.0 | 2.91% | 1.13 | the relic first guardian difficulty settings | — |
| /guides/secret-areas | 168 | 5 | 2.98% | 16.2 | 2.94% | 1.01 | the relic first guardian wiki | — |
| /tier-list | 157 | 6 | 3.82% | 7.9 | 2.91% | 1.32 | the relic first guardian wiki | — |
| /guides/combat-guide | 114 | 0 | 0.00% | 9.3 | 2.91% | 0.00 | how to start relic guardian | 改 title/description |
| /guides/artifacts-guide | 108 | 0 | 0.00% | 25.2 | — | — | gear relics | 样本不足 |
| /guides/editions-preorder-guide | 104 | 0 | 0.00% | 12.5 | 2.94% | 0.00 | the relic: first guardian + dlc | 改 title/description |

