# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 4267 | 30 | 0.70% | 7.2 | 2.20% | 0.32 | gone fishing game | 改 title/description |
| /guides/gone-fishing-legendary-fish | 2185 | 35 | 1.60% | 6.7 | 2.20% | 0.73 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-enemies-guide | 1772 | 39 | 2.20% | 6.3 | 2.20% | 1.00 | gone fishing monsters | — |
| /guides/gone-fishing-lake-entity-boss | 1586 | 110 | 6.94% | 4.6 | 2.20% | 3.15 | gone fishing boss | — |
| /guides/gone-fishing-best-perks | 894 | 42 | 4.70% | 4.0 | 2.20% | 2.13 | gone fishing best perks | — |
| /guides | 824 | 26 | 3.16% | 8.6 | 2.20% | 1.43 | gone fishing guide | — |
| /guides/gone-fishing-sacrifice-quota | 345 | 8 | 2.32% | 4.0 | 2.20% | 1.05 | i want to know the exact number | — |
| / | 268 | 5 | 1.87% | 9.8 | 2.20% | 0.85 | gone fishing wiki | — |
| /tier-list | 268 | 2 | 0.75% | 6.4 | 2.20% | 0.34 | gone fishing totems | 改 title/description |

