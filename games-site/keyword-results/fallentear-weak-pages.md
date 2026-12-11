# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 533 | 58 | 10.88% | 4.5 | 5.25% | 2.07 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 495 | 20 | 4.04% | 7.8 | 5.25% | 0.77 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 419 | 22 | 5.25% | 5.9 | 5.25% | 1.00 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 313 | 12 | 3.83% | 6.1 | 5.25% | 0.73 | fallen tear the ascension guide | — |
| /guides/endings-guide | 254 | 35 | 13.78% | 4.5 | 5.25% | 2.62 | fallen tear guide | — |
| /guides/boss-guide | 184 | 13 | 7.07% | 6.5 | 5.25% | 1.35 | fallen tear the ascension guide | — |
| /guides/game-length-guide | 137 | 0 | 0.00% | 7.3 | 5.25% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| / | 130 | 2 | 1.54% | 10.0 | 5.25% | 0.29 | fallen tear | 改 title/description |
| /tier-list | 126 | 11 | 8.73% | 8.8 | 5.25% | 1.66 | fallen tear the ascension all bonds | — |

