# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 525 | 57 | 10.86% | 4.5 | 5.34% | 2.03 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 495 | 21 | 4.24% | 7.8 | 5.34% | 0.79 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 412 | 22 | 5.34% | 5.9 | 5.34% | 1.00 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 310 | 12 | 3.87% | 6.2 | 5.34% | 0.72 | fallen tear the ascension guide | — |
| /guides/endings-guide | 258 | 36 | 13.95% | 4.5 | 5.34% | 2.61 | fallen tear guide | — |
| /guides/boss-guide | 190 | 13 | 6.84% | 6.4 | 5.34% | 1.28 | fallen tear the ascension guide | — |
| /guides/game-length-guide | 136 | 0 | 0.00% | 7.4 | 5.34% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| / | 127 | 2 | 1.57% | 10.0 | 5.34% | 0.29 | fallen tear | 改 title/description |
| /tier-list | 124 | 11 | 8.87% | 8.8 | 5.34% | 1.66 | fallen tear the ascension all bonds | — |

