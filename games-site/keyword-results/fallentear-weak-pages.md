# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 534 | 53 | 9.93% | 4.6 | 5.08% | 1.95 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 453 | 17 | 3.75% | 7.8 | 5.08% | 0.74 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 343 | 18 | 5.25% | 5.9 | 5.08% | 1.03 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 318 | 10 | 3.14% | 6.2 | 5.08% | 0.62 | fallen tear the ascension guide | — |
| /guides/endings-guide | 274 | 38 | 13.87% | 4.3 | 5.08% | 2.73 | fallen tear guide | — |
| / | 153 | 3 | 1.96% | 9.7 | 5.08% | 0.39 | fallen tear the ascension wiki | 改 title/description |
| /guides/game-length-guide | 146 | 0 | 0.00% | 7.0 | 5.08% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 132 | 10 | 7.58% | 7.9 | 5.08% | 1.49 | fallen tear the ascension all bonds | — |
| /guides/boss-guide | 118 | 6 | 5.08% | 7.3 | 5.08% | 1.00 | fallen tear the ascension guide | — |

