# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 562 | 49 | 8.72% | 4.9 | 4.67% | 1.87 | fallen tear bonds | — |
| /guides/walkthrough-guide | 437 | 15 | 3.43% | 8.1 | 4.67% | 0.73 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 303 | 15 | 4.95% | 5.9 | 4.67% | 1.06 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 295 | 9 | 3.05% | 6.3 | 4.67% | 0.65 | fallen tear the ascension guide | — |
| /guides/endings-guide | 270 | 33 | 12.22% | 4.3 | 4.67% | 2.62 | fallen tear guide | — |
| /guides/game-length-guide | 146 | 0 | 0.00% | 6.9 | 4.67% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| / | 139 | 3 | 2.16% | 9.9 | 4.67% | 0.46 | fallen tear the ascension wiki | 改 title/description |
| /tier-list | 119 | 8 | 6.72% | 8.2 | 4.67% | 1.44 | fallen tear the ascension bonds | — |
| /guides/boss-guide | 107 | 5 | 4.67% | 7.9 | 4.67% | 1.00 | fallen tear the ascension guide | — |

