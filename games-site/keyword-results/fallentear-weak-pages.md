# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 512 | 54 | 10.55% | 4.3 | 5.90% | 1.79 | fallen tear bonds | — |
| /guides/walkthrough-guide | 480 | 21 | 4.38% | 7.6 | 5.90% | 0.74 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 386 | 19 | 4.92% | 5.8 | 5.90% | 0.83 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 323 | 12 | 3.72% | 6.0 | 5.90% | 0.63 | fallen tear the ascension guide | — |
| /guides/endings-guide | 223 | 29 | 13.00% | 4.9 | 5.90% | 2.20 | fallen tear guide | — |
| /guides/boss-guide | 160 | 11 | 6.88% | 6.8 | 5.90% | 1.17 | fallen tear the ascension guide | — |
| /guides/game-length-guide | 142 | 0 | 0.00% | 7.3 | 5.90% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 126 | 11 | 8.73% | 7.4 | 5.90% | 1.48 | fallen tear the ascension all bonds | — |

