# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 542 | 52 | 9.59% | 4.6 | 5.32% | 1.80 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 438 | 16 | 3.65% | 8.1 | 5.32% | 0.69 | fallen tear the ascension walkthrough | — |
| /guides/progression-ascension-guide | 307 | 9 | 2.93% | 6.3 | 5.32% | 0.55 | fallen tear the ascension guide | — |
| /guides/map-regions-guide | 301 | 16 | 5.32% | 6.0 | 5.32% | 1.00 | fallen tear the ascension map | — |
| /guides/endings-guide | 280 | 37 | 13.21% | 4.3 | 5.32% | 2.49 | fallen tear guide | — |
| / | 145 | 3 | 2.07% | 9.8 | 5.32% | 0.39 | fallen tear the ascension wiki | 改 title/description |
| /guides/game-length-guide | 145 | 0 | 0.00% | 6.9 | 5.32% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 128 | 10 | 7.81% | 7.9 | 5.32% | 1.47 | fallen tear the ascension all bonds | — |
| /guides/boss-guide | 108 | 6 | 5.56% | 7.8 | 5.32% | 1.05 | fallen tear the ascension guide | — |

