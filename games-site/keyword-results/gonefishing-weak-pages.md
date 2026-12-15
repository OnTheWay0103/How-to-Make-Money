# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 4329 | 31 | 0.72% | 7.3 | 2.75% | 0.26 | gone fishing tips | 改 title/description |
| /guides/gone-fishing-legendary-fish | 1922 | 53 | 2.76% | 6.4 | 2.75% | 1.00 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-enemies-guide | 1921 | 51 | 2.65% | 6.0 | 2.75% | 0.97 | gone fishing monsters | — |
| /guides/gone-fishing-lake-entity-boss | 1392 | 117 | 8.41% | 4.1 | 2.75% | 3.06 | gone fishing boss fight | — |
| /guides/gone-fishing-best-perks | 804 | 28 | 3.48% | 4.3 | 2.75% | 1.27 | gone fishing best perks | — |
| /guides | 727 | 20 | 2.75% | 8.6 | 2.75% | 1.00 | gone fishing guide | — |
| / | 358 | 7 | 1.96% | 11.2 | — | — | gone fishing wiki | 样本不足 |
| /tier-list | 210 | 4 | 1.90% | 6.3 | 2.75% | 0.69 | gone fishing totems | — |
| /faq | 110 | 0 | 0.00% | 11.9 | — | — | is gone fishing crossplay | 样本不足 |

