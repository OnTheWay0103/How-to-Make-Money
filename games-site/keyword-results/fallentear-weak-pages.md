# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 514 | 54 | 10.51% | 4.3 | 5.63% | 1.87 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 491 | 22 | 4.48% | 7.6 | 5.63% | 0.80 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 392 | 19 | 4.85% | 5.9 | 5.63% | 0.86 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 334 | 12 | 3.59% | 5.9 | 5.63% | 0.64 | fallen tear the ascension guide | — |
| /guides/endings-guide | 232 | 32 | 13.79% | 4.7 | 5.63% | 2.45 | fallen tear guide | — |
| /guides/boss-guide | 156 | 10 | 6.41% | 6.8 | 5.63% | 1.14 | fallen tear the ascension guide | — |
| /guides/game-length-guide | 145 | 0 | 0.00% | 7.2 | 5.63% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 128 | 11 | 8.59% | 7.4 | 5.63% | 1.53 | fallen tear the ascension all bonds | — |

