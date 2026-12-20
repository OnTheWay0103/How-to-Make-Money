# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 504 | 53 | 10.52% | 4.4 | 5.00% | 2.10 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 450 | 21 | 4.67% | 7.7 | 5.00% | 0.93 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 360 | 18 | 5.00% | 5.8 | 5.00% | 1.00 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 331 | 10 | 3.02% | 6.0 | 5.00% | 0.60 | fallen tear the ascension guide | — |
| /guides/endings-guide | 274 | 38 | 13.87% | 4.2 | 5.00% | 2.77 | fallen tear guide | — |
| / | 162 | 4 | 2.47% | 9.9 | 5.00% | 0.49 | fallen tear the ascension wiki | 改 title/description |
| /guides/game-length-guide | 143 | 0 | 0.00% | 7.2 | 5.00% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 133 | 10 | 7.52% | 7.8 | 5.00% | 1.50 | fallen tear the ascension all bonds | — |
| /guides/boss-guide | 131 | 8 | 6.11% | 7.4 | 5.00% | 1.22 | fallen tear the ascension guide | — |

