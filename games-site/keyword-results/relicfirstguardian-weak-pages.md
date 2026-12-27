# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1646 | 36 | 2.19% | 7.9 | 3.12% | 0.70 | the relic first guardian walkthrough | — |
| /guides/builds-guide | 506 | 12 | 2.37% | 7.4 | 3.12% | 0.76 | the relic first guardian character creation | — |
| /guides/walkthrough | 470 | 16 | 3.40% | 12.9 | 2.66% | 1.28 | the relic first guardian walkthrough | — |
| / | 435 | 13 | 2.99% | 13.4 | 2.66% | 1.12 | the relic first guardian | — |
| /guides/all-bosses-list | 341 | 20 | 5.87% | 5.3 | 3.12% | 1.88 | the relic first guardian bosses | — |
| /guides/controls-settings-guide | 338 | 5 | 1.48% | 7.6 | 3.12% | 0.47 | the relic first guardian system requirements | 改 title/description |
| /guides/weapons-guide | 324 | 16 | 4.94% | 6.5 | 3.12% | 1.58 | the relic first guardian weapons | — |
| /guides/difficulty-guide | 191 | 8 | 4.19% | 6.9 | 3.12% | 1.34 | the relic first guardian difficulty settings | — |
| /guides/upgrade-system | 187 | 3 | 1.60% | 11.2 | 2.66% | 0.60 | relic shard | — |
| /guides/secret-areas | 167 | 5 | 2.99% | 16.2 | 2.66% | 1.13 | the relic first guardian wiki | — |
| /tier-list | 155 | 6 | 3.87% | 8.0 | 3.12% | 1.24 | the relic first guardian wiki | — |
| /guides/runes-guide | 129 | 3 | 2.33% | 11.1 | 2.66% | 0.88 | runes and relics | — |
| /guides/combat-guide | 112 | 0 | 0.00% | 9.3 | 3.12% | 0.00 | how to start relic guardian | 改 title/description |
| /guides/editions-preorder-guide | 111 | 0 | 0.00% | 12.2 | 2.66% | 0.00 | the relic: first guardian + dlc | 改 title/description |
| /guides/artifacts-guide | 107 | 0 | 0.00% | 25.3 | — | — | gear relics | 样本不足 |

