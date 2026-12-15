# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1890 | 48 | 2.54% | 7.4 | 2.87% | 0.88 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 492 | 14 | 2.85% | 9.0 | 2.87% | 0.99 | the relic first guardian character creation | — |
| / | 475 | 11 | 2.32% | 13.4 | 2.32% | 1.00 | the relic first guardian | — |
| /guides/controls-settings-guide | 439 | 8 | 1.82% | 7.3 | 2.87% | 0.63 | the relic first guardian system requirements | — |
| /guides/walkthrough | 414 | 16 | 3.86% | 13.6 | 2.32% | 1.67 | the relic first guardian walkthrough | — |
| /guides/weapons-guide | 322 | 16 | 4.97% | 7.1 | 2.87% | 1.73 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 293 | 21 | 7.17% | 5.3 | 2.87% | 2.50 | the relic first guardian bosses | — |
| /guides/secret-areas | 171 | 5 | 2.92% | 18.0 | 2.32% | 1.26 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 138 | 4 | 2.90% | 7.2 | 2.87% | 1.01 | the relic first guardian mods | — |
| /tier-list | 136 | 7 | 5.15% | 8.2 | 2.87% | 1.79 | the relic first guardian wiki | — |
| /guides/resource-loot-guide | 134 | 0 | 0.00% | 16.9 | 2.32% | 0.00 | farm gold | 改 title/description |
| /guides/artifacts-guide | 134 | 0 | 0.00% | 24.9 | — | — | gear relics | 样本不足 |
| /guides/combat-guide | 118 | 2 | 1.69% | 9.0 | 2.87% | 0.59 | how to start relic guardian | — |
| /guides/editions-preorder-guide | 109 | 0 | 0.00% | 14.4 | 2.32% | 0.00 | the relic: first guardian + dlc | 改 title/description |

