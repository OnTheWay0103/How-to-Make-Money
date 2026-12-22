# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1694 | 39 | 2.30% | 7.8 | 3.17% | 0.73 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 500 | 13 | 2.60% | 7.6 | 3.17% | 0.82 | the relic first guardian character creation | — |
| / | 469 | 14 | 2.99% | 13.2 | 2.96% | 1.01 | the relic first guardian | — |
| /guides/walkthrough | 427 | 18 | 4.22% | 13.5 | 2.96% | 1.42 | the relic first guardian walkthrough | — |
| /guides/controls-settings-guide | 378 | 4 | 1.06% | 7.2 | 3.17% | 0.33 | the relic first guardian system requirements | 改 title/description |
| /guides/weapons-guide | 315 | 16 | 5.08% | 6.7 | 3.17% | 1.60 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 311 | 20 | 6.43% | 5.1 | 3.17% | 2.03 | the relic first guardian bosses | — |
| /guides/upgrade-system | 185 | 3 | 1.62% | 11.2 | 2.96% | 0.55 | relic shard | — |
| /guides/secret-areas | 169 | 5 | 2.96% | 16.5 | 2.96% | 1.00 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 160 | 6 | 3.75% | 7.4 | 3.17% | 1.18 | the relic first guardian difficulty settings | — |
| /tier-list | 157 | 6 | 3.82% | 7.9 | 3.17% | 1.20 | the relic first guardian wiki | — |
| /guides/combat-guide | 121 | 0 | 0.00% | 9.1 | 3.17% | 0.00 | how to start relic guardian | 改 title/description |
| /guides/artifacts-guide | 113 | 0 | 0.00% | 24.9 | — | — | gear relics | 样本不足 |
| /guides/editions-preorder-guide | 103 | 0 | 0.00% | 13.1 | 2.96% | 0.00 | the relic: first guardian + dlc | 改 title/description |

