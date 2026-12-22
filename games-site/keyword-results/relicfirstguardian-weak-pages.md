# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1665 | 37 | 2.22% | 7.8 | 3.12% | 0.71 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 474 | 14 | 2.95% | 8.0 | 3.12% | 0.95 | the relic first guardian character creation | — |
| / | 469 | 14 | 2.99% | 13.2 | 2.38% | 1.25 | the relic first guardian | — |
| /guides/walkthrough | 424 | 18 | 4.25% | 13.6 | 2.38% | 1.78 | the relic first guardian walkthrough | — |
| /guides/controls-settings-guide | 388 | 4 | 1.03% | 7.2 | 3.12% | 0.33 | the relic first guardian system requirements | 改 title/description |
| /guides/weapons-guide | 311 | 15 | 4.82% | 6.8 | 3.12% | 1.55 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 294 | 19 | 6.46% | 5.2 | 3.12% | 2.07 | the relic first guardian bosses | — |
| /guides/upgrade-system | 185 | 4 | 2.16% | 11.2 | 2.38% | 0.91 | relic shard | — |
| /guides/secret-areas | 168 | 4 | 2.38% | 16.9 | 2.38% | 1.00 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 152 | 5 | 3.29% | 7.6 | 3.12% | 1.05 | the relic first guardian difficulty settings | — |
| /tier-list | 142 | 6 | 4.23% | 8.2 | 3.12% | 1.35 | the relic first guardian wiki | — |
| /guides/combat-guide | 123 | 0 | 0.00% | 9.0 | 3.12% | 0.00 | how to start relic guardian | 改 title/description |
| /guides/artifacts-guide | 111 | 0 | 0.00% | 26.0 | — | — | gear relics | 样本不足 |
| /guides/editions-preorder-guide | 101 | 0 | 0.00% | 13.6 | 2.38% | 0.00 | the relic: first guardian + dlc | 改 title/description |

