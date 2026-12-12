# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 4026 | 29 | 0.72% | 7.3 | 2.68% | 0.27 | gone fishing tips | 改 title/description |
| /guides/gone-fishing-legendary-fish | 1845 | 54 | 2.93% | 6.3 | 2.68% | 1.09 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-enemies-guide | 1790 | 48 | 2.68% | 5.9 | 2.68% | 1.00 | gone fishing monsters | — |
| /guides/gone-fishing-best-perks | 763 | 28 | 3.67% | 4.2 | 2.68% | 1.37 | gone fishing best perks | — |
| /guides | 675 | 19 | 2.81% | 8.7 | 2.68% | 1.05 | gone fishing best perks | — |
| / | 328 | 6 | 1.83% | 11.4 | — | — | gone fishing wiki | 样本不足 |
| /guides/gone-fishing-sacrifice-quota | 305 | 6 | 1.97% | 4.0 | 2.68% | 0.73 | i want to know the exact number | — |
| /tier-list | 198 | 4 | 2.02% | 6.4 | 2.68% | 0.75 | gone fishing totems | — |
| /faq | 107 | 0 | 0.00% | 11.5 | — | — | is gone fishing crossplay | 样本不足 |

