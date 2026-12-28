# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1625 | 40 | 2.46% | 7.7 | 3.65% | 0.68 | the relic first guardian walkthrough | — |
| /guides/walkthrough | 503 | 18 | 3.58% | 11.9 | 3.20% | 1.12 | the relic first guardian walkthrough | — |
| /guides/builds-guide | 477 | 9 | 1.89% | 7.3 | 3.65% | 0.52 | the relic first guardian character creation | — |
| / | 424 | 12 | 2.83% | 13.0 | 3.20% | 0.88 | the relic first guardian | — |
| /guides/all-bosses-list | 333 | 20 | 6.01% | 5.3 | 3.65% | 1.65 | the relic first guardian boss list | — |
| /guides/weapons-guide | 315 | 16 | 5.08% | 6.1 | 3.65% | 1.39 | the relic first guardian weapons | — |
| /guides/controls-settings-guide | 308 | 5 | 1.62% | 7.9 | 3.65% | 0.45 | the relic first guardian system requirements | 改 title/description |
| /guides/difficulty-guide | 207 | 10 | 4.83% | 6.6 | 3.65% | 1.32 | the relic first guardian difficulty settings | — |
| /tier-list | 157 | 8 | 5.10% | 7.9 | 3.65% | 1.40 | the relic first guardian wiki | — |
| /guides/secret-areas | 156 | 6 | 3.85% | 15.2 | 3.20% | 1.20 | the relic first guardian wiki | — |
| /guides/editions-preorder-guide | 112 | 0 | 0.00% | 12.1 | 3.20% | 0.00 | the relic: first guardian + dlc | 改 title/description |
| /guides/combat-guide | 111 | 0 | 0.00% | 9.3 | 3.65% | 0.00 | how to start relic guardian | 改 title/description |

