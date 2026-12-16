# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1840 | 49 | 2.66% | 7.4 | 2.85% | 0.93 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 492 | 14 | 2.85% | 8.8 | 2.85% | 1.00 | the relic first guardian character creation | — |
| / | 466 | 12 | 2.58% | 13.3 | 2.58% | 1.00 | the relic first guardian | — |
| /guides/controls-settings-guide | 435 | 8 | 1.84% | 7.1 | 2.85% | 0.64 | the relic first guardian system requirements | — |
| /guides/walkthrough | 397 | 16 | 4.03% | 13.6 | 2.58% | 1.57 | the relic first guardian walkthrough | — |
| /guides/weapons-guide | 298 | 14 | 4.70% | 7.0 | 2.85% | 1.65 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 289 | 18 | 6.23% | 5.3 | 2.85% | 2.18 | the relic first guardian bosses | — |
| /guides/secret-areas | 168 | 5 | 2.98% | 18.2 | 2.58% | 1.16 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 140 | 4 | 2.86% | 7.1 | 2.85% | 1.00 | the relic first guardian mods | — |
| /tier-list | 138 | 7 | 5.07% | 8.2 | 2.85% | 1.78 | the relic first guardian wiki | — |
| /guides/artifacts-guide | 131 | 0 | 0.00% | 24.9 | — | — | gear relics | 样本不足 |
| /guides/resource-loot-guide | 126 | 0 | 0.00% | 17.0 | 2.58% | 0.00 | farm gold | 改 title/description |
| /guides/combat-guide | 117 | 2 | 1.71% | 9.0 | 2.85% | 0.60 | how to start relic guardian | — |
| /guides/editions-preorder-guide | 105 | 0 | 0.00% | 14.8 | 2.58% | 0.00 | the relic: first guardian + dlc | 改 title/description |

