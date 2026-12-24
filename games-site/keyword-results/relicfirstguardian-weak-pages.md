# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1689 | 41 | 2.43% | 7.8 | 3.04% | 0.80 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 502 | 13 | 2.59% | 7.6 | 3.04% | 0.85 | the relic first guardian character creation | — |
| / | 458 | 13 | 2.84% | 13.3 | 2.84% | 1.00 | the relic first guardian | — |
| /guides/walkthrough | 435 | 18 | 4.14% | 13.4 | 2.84% | 1.46 | the relic first guardian walkthrough | — |
| /guides/controls-settings-guide | 378 | 6 | 1.59% | 7.3 | 3.04% | 0.52 | the relic first guardian system requirements | — |
| /guides/all-bosses-list | 335 | 22 | 6.57% | 5.1 | 3.04% | 2.16 | the relic first guardian bosses | — |
| /guides/weapons-guide | 315 | 17 | 5.40% | 6.5 | 3.04% | 1.78 | the relic first guardian weapons | — |
| /guides/difficulty-guide | 172 | 6 | 3.49% | 7.0 | 3.04% | 1.15 | the relic first guardian difficulty settings | — |
| /guides/secret-areas | 172 | 5 | 2.91% | 16.3 | 2.84% | 1.02 | the relic first guardian journal locations | — |
| /tier-list | 158 | 6 | 3.80% | 8.0 | 3.04% | 1.25 | the relic first guardian wiki | — |
| /guides/runes-guide | 134 | 3 | 2.24% | 11.0 | 2.84% | 0.79 | runes and relics | — |
| /guides/combat-guide | 120 | 0 | 0.00% | 9.2 | 3.04% | 0.00 | how to start relic guardian | 改 title/description |
| /guides/artifacts-guide | 111 | 0 | 0.00% | 24.8 | — | — | gear relics | 样本不足 |
| /guides/editions-preorder-guide | 103 | 0 | 0.00% | 13.1 | 2.84% | 0.00 | the relic: first guardian + dlc | 改 title/description |

