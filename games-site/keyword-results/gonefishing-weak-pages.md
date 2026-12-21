# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 4256 | 33 | 0.78% | 7.1 | 2.63% | 0.29 | gone fishing game | 改 title/description |
| /guides/gone-fishing-legendary-fish | 2094 | 52 | 2.48% | 6.4 | 2.63% | 0.94 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-enemies-guide | 1898 | 50 | 2.63% | 6.0 | 2.63% | 1.00 | gone fishing monsters | — |
| /guides/gone-fishing-lake-entity-boss | 1523 | 113 | 7.42% | 4.1 | 2.63% | 2.82 | gone fishing boss | — |
| /guides/gone-fishing-best-perks | 813 | 33 | 4.06% | 4.1 | 2.63% | 1.54 | gone fishing best perks | — |
| /guides | 748 | 20 | 2.67% | 8.4 | 2.63% | 1.01 | gone fishing guide | — |
| /tier-list | 225 | 4 | 1.78% | 6.6 | 2.63% | 0.67 | gone fishing totems | — |
| /faq | 111 | 0 | 0.00% | 11.6 | — | — | is gone fishing crossplay | 样本不足 |

