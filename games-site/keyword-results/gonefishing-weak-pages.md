# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 4099 | 28 | 0.68% | 7.2 | 2.32% | 0.29 | gone fishing game | 改 title/description |
| /guides/gone-fishing-legendary-fish | 2128 | 42 | 1.97% | 6.8 | 2.32% | 0.85 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-enemies-guide | 1767 | 41 | 2.32% | 6.3 | 2.32% | 1.00 | gone fishing monsters | — |
| /guides/gone-fishing-lake-entity-boss | 1512 | 108 | 7.14% | 4.4 | 2.32% | 3.08 | gone fishing boss | — |
| /guides/gone-fishing-best-perks | 852 | 42 | 4.93% | 4.1 | 2.32% | 2.12 | gone fishing best perks | — |
| /guides | 777 | 21 | 2.70% | 8.6 | 2.32% | 1.16 | gone fishing guide | — |
| /tier-list | 261 | 2 | 0.77% | 6.6 | 2.32% | 0.33 | gone fishing totems | 改 title/description |
| /faq | 100 | 0 | 0.00% | 11.4 | — | — | is gone fishing crossplay | 样本不足 |

