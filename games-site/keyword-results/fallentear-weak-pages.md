# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 502 | 53 | 10.56% | 4.3 | 5.04% | 2.09 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 456 | 18 | 3.95% | 7.8 | 5.04% | 0.78 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 351 | 18 | 5.13% | 5.8 | 5.04% | 1.02 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 319 | 11 | 3.45% | 6.1 | 5.04% | 0.68 | fallen tear the ascension guide | — |
| /guides/endings-guide | 262 | 37 | 14.12% | 4.3 | 5.04% | 2.80 | fallen tear guide | — |
| / | 158 | 3 | 1.90% | 9.6 | 5.04% | 0.38 | fallen tear the ascension wiki | 改 title/description |
| /guides/game-length-guide | 148 | 0 | 0.00% | 7.0 | 5.04% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 130 | 10 | 7.69% | 7.9 | 5.04% | 1.53 | fallen tear the ascension all bonds | — |
| /guides/boss-guide | 119 | 6 | 5.04% | 7.2 | 5.04% | 1.00 | fallen tear the ascension guide | — |

