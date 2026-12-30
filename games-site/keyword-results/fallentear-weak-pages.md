# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 580 | 44 | 7.59% | 5.0 | 4.35% | 1.74 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 455 | 12 | 2.64% | 8.2 | 4.35% | 0.61 | fallen tear the ascension walkthrough | — |
| /guides/endings-guide | 279 | 30 | 10.75% | 4.3 | 4.35% | 2.47 | fallen tear guide | — |
| /guides/progression-ascension-guide | 279 | 7 | 2.51% | 6.4 | 4.35% | 0.58 | fallen tear the ascension guide | — |
| /guides/map-regions-guide | 253 | 11 | 4.35% | 5.8 | 4.35% | 1.00 | fallen tear the ascension map | — |
| /guides/game-length-guide | 152 | 0 | 0.00% | 6.8 | 4.35% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 106 | 9 | 8.49% | 8.0 | 4.35% | 1.95 | fallen tear bonds | — |

