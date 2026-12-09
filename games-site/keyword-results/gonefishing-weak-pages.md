# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 3369 | 27 | 0.80% | 7.3 | 2.95% | 0.27 | gone fishing tips | 改 title/description |
| /guides/gone-fishing-enemies-guide | 1529 | 43 | 2.81% | 5.7 | 2.95% | 0.95 | gone fishing shark man | — |
| /guides/gone-fishing-legendary-fish | 1464 | 47 | 3.21% | 6.3 | 2.95% | 1.09 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-lake-entity-boss | 1217 | 123 | 10.11% | 4.0 | 2.95% | 3.43 | gone fishing boss fight | — |
| /guides/gone-fishing-best-perks | 648 | 20 | 3.09% | 4.5 | 2.95% | 1.05 | gone fishing best perks | — |
| /guides | 568 | 21 | 3.70% | 9.2 | 2.95% | 1.25 | gone fishing best perks | — |
| / | 285 | 5 | 1.75% | 11.4 | — | — | gone fishing wiki | 样本不足 |
| /guides/gone-fishing-sacrifice-quota | 250 | 5 | 2.00% | 4.1 | 2.95% | 0.68 | i want to know the exact number | — |
| /tier-list | 159 | 4 | 2.52% | 6.6 | 2.95% | 0.85 | gone fishing best perks | — |
| /faq | 100 | 0 | 0.00% | 12.0 | — | — | is gone fishing crossplay | 样本不足 |

