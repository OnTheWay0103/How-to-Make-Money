# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 516 | 58 | 11.24% | 4.3 | 6.01% | 1.87 | fallen tear bonds | — |
| /guides/walkthrough-guide | 494 | 20 | 4.05% | 7.6 | 6.01% | 0.67 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 389 | 20 | 5.14% | 5.9 | 6.01% | 0.86 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 316 | 11 | 3.48% | 6.1 | 6.01% | 0.58 | fallen tear the ascension guide | — |
| /guides/endings-guide | 219 | 26 | 11.87% | 4.9 | 6.01% | 1.98 | fallen tear guide | — |
| /guides/boss-guide | 160 | 11 | 6.88% | 6.8 | 6.01% | 1.14 | fallen tear the ascension guide | — |
| /guides/game-length-guide | 141 | 0 | 0.00% | 7.3 | 6.01% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 125 | 11 | 8.80% | 8.8 | 6.01% | 1.46 | fallen tear the ascension all bonds | — |

