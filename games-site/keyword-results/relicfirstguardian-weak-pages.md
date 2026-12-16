# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1818 | 45 | 2.48% | 7.4 | 2.86% | 0.87 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 486 | 14 | 2.88% | 8.5 | 2.86% | 1.01 | the relic first guardian character creation | — |
| / | 472 | 13 | 2.75% | 13.1 | 2.75% | 1.00 | the relic first guardian | — |
| /guides/controls-settings-guide | 434 | 7 | 1.61% | 7.0 | 2.86% | 0.56 | the relic first guardian system requirements | — |
| /guides/walkthrough | 390 | 16 | 4.10% | 13.8 | 2.75% | 1.49 | the relic first guardian walkthrough | — |
| /guides/all-bosses-list | 301 | 18 | 5.98% | 5.4 | 2.86% | 2.09 | the relic first guardian bosses | — |
| /guides/weapons-guide | 299 | 17 | 5.69% | 7.1 | 2.86% | 1.99 | the relic first guardian weapons | — |
| /guides/secret-areas | 173 | 7 | 4.05% | 17.3 | 2.75% | 1.47 | the relic first guardian journal locations | — |
| /tier-list | 144 | 7 | 4.86% | 8.2 | 2.86% | 1.70 | the relic first guardian wiki | — |
| /guides/difficulty-guide | 141 | 4 | 2.84% | 7.1 | 2.86% | 0.99 | the relic first guardian mods | — |
| /guides/artifacts-guide | 128 | 0 | 0.00% | 24.8 | — | — | gear relics | 样本不足 |
| /guides/resource-loot-guide | 124 | 0 | 0.00% | 15.9 | 2.75% | 0.00 | farm gold | 改 title/description |
| /guides/combat-guide | 117 | 2 | 1.71% | 8.9 | 2.86% | 0.60 | how to start relic guardian | — |
| /guides/editions-preorder-guide | 108 | 0 | 0.00% | 14.5 | 2.75% | 0.00 | the relic: first guardian + dlc | 改 title/description |

