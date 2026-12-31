# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1655 | 41 | 2.48% | 7.5 | 2.48% | 1.00 | the relic first guardian walkthrough | — |
| /guides/builds-guide | 467 | 9 | 1.93% | 7.1 | 2.48% | 0.78 | the relic first guardian character creation | — |
| / | 386 | 12 | 3.11% | 13.1 | 3.11% | 1.00 | the relic first guardian | — |
| /guides/weapons-guide | 328 | 17 | 5.18% | 5.4 | 2.48% | 2.09 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 325 | 20 | 6.15% | 5.0 | 2.48% | 2.48 | the relic first guardian boss list | — |
| /guides/controls-settings-guide | 296 | 5 | 1.69% | 7.9 | 2.48% | 0.68 | the relic first guardian system requirements | — |
| /guides/difficulty-guide | 196 | 9 | 4.59% | 6.7 | 2.48% | 1.85 | the relic first guardian difficulty settings | — |
| /guides/upgrade-system | 161 | 3 | 1.86% | 8.0 | 2.48% | 0.75 | relic shard | — |
| /tier-list | 158 | 8 | 5.06% | 7.8 | 2.48% | 2.04 | the relic first guardian weapons | — |
| /guides/secret-areas | 144 | 6 | 4.17% | 13.4 | 3.11% | 1.34 | hidden relics | — |
| /guides/editions-preorder-guide | 108 | 0 | 0.00% | 11.0 | 3.11% | 0.00 | the relic: first guardian + dlc | 改 title/description |
| /guides/combat-guide | 106 | 0 | 0.00% | 8.2 | 2.48% | 0.00 | how to start relic guardian | 改 title/description |

