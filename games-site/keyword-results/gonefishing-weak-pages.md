# GONE Fishing Horror Game Wiki（gonefishingwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-07 → 2026-12-04（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gone-fishing-beginner-guide | 2373 | 15 | 0.63% | 7.5 | 2.40% | 0.26 | gone fishing tips | 改 title/description |
| /guides/gone-fishing-enemies-guide | 1123 | 27 | 2.40% | 5.8 | 2.40% | 1.00 | gone fishing shark man | — |
| /guides/gone-fishing-legendary-fish | 1047 | 43 | 4.11% | 6.2 | 2.40% | 1.71 | gone fishing how to catch legendary fish | — |
| /guides/gone-fishing-lake-entity-boss | 948 | 108 | 11.39% | 4.4 | 2.40% | 4.74 | gone fishing boss fight | — |
| /guides/gone-fishing-best-perks | 513 | 22 | 4.29% | 4.4 | 2.40% | 1.78 | gone fishing best perks | — |
| /guides | 362 | 6 | 1.66% | 9.8 | 2.40% | 0.69 | gone fishing guide | — |
| / | 176 | 4 | 2.27% | 11.4 | — | — | gone fishing wiki | 样本不足 |
| /guides/gone-fishing-sacrifice-quota | 133 | 3 | 2.26% | 4.9 | 2.40% | 0.94 | what would the adress be | — |

