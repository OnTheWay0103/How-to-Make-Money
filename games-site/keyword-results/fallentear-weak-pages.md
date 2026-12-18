# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 506 | 53 | 10.47% | 4.3 | 6.30% | 1.66 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 483 | 21 | 4.35% | 7.7 | 6.30% | 0.69 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 383 | 20 | 5.22% | 5.7 | 6.30% | 0.83 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 339 | 11 | 3.24% | 6.1 | 6.30% | 0.51 | fallen tear the ascension guide | — |
| /guides/endings-guide | 256 | 35 | 13.67% | 4.4 | 6.30% | 2.17 | fallen tear guide | — |
| /guides/boss-guide | 149 | 11 | 7.38% | 6.8 | 6.30% | 1.17 | fallen tear the ascension guide | — |
| /guides/game-length-guide | 145 | 0 | 0.00% | 7.2 | 6.30% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 129 | 11 | 8.53% | 7.5 | 6.30% | 1.35 | fallen tear the ascension all bonds | — |

