# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 525 | 59 | 11.24% | 4.3 | 6.08% | 1.85 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 496 | 20 | 4.03% | 7.7 | 6.08% | 0.66 | fallen tear the ascension walkthrough | — |
| /guides/map-regions-guide | 395 | 20 | 5.06% | 5.9 | 6.08% | 0.83 | fallen tear the ascension map | — |
| /guides/progression-ascension-guide | 315 | 12 | 3.81% | 6.1 | 6.08% | 0.63 | fallen tear the ascension guide | — |
| /guides/endings-guide | 229 | 27 | 11.79% | 4.7 | 6.08% | 1.94 | fallen tear guide | — |
| /guides/boss-guide | 169 | 12 | 7.10% | 6.6 | 6.08% | 1.17 | fallen tear the ascension guide | — |
| /guides/game-length-guide | 142 | 0 | 0.00% | 7.2 | 6.08% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 121 | 9 | 7.44% | 9.0 | 6.08% | 1.22 | fallen tear the ascension all bonds | — |

