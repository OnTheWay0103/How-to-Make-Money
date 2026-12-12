# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 528 | 59 | 11.17% | 4.4 | 5.21% | 2.14 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 494 | 21 | 4.25% | 7.7 | 5.21% | 0.82 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 403 | 21 | 5.21% | 5.9 | 5.21% | 1.00 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 314 | 12 | 3.82% | 6.1 | 5.21% | 0.73 | fallen tear the ascension guide | — |
| /guides/endings-guide | 242 | 30 | 12.40% | 4.6 | 5.21% | 2.38 | fallen tear guide | — |
| /guides/boss-guide | 173 | 13 | 7.51% | 6.6 | 5.21% | 1.44 | fallen tear the ascension guide | — |
| /guides/game-length-guide | 139 | 0 | 0.00% | 7.3 | 5.21% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| / | 133 | 2 | 1.50% | 9.8 | 5.21% | 0.29 | fallen tear | 改 title/description |
| /tier-list | 123 | 11 | 8.94% | 9.0 | 5.21% | 1.72 | fallen tear the ascension all bonds | — |

