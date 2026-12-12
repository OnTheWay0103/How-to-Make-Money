# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2260 | 16 | 0.71% | 9.5 | 1.01% | 0.70 | iron nest missions | — |
| /guides/beginner-guide | 2050 | 10 | 0.49% | 15.7 | 0.66% | 0.74 | how to play iron nest | — |
| /guides | 1349 | 6 | 0.44% | 26.6 | 0.44% | 1.00 | iron nest wiki | — |
| /guides/controls-guide | 1259 | 6 | 0.48% | 9.9 | 1.01% | 0.47 | iron nest controller | 改 title/description |
| /guides/loading-aiming-guide | 1064 | 7 | 0.66% | 12.6 | 0.66% | 1.00 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1015 | 10 | 0.99% | 8.8 | 1.01% | 0.98 | iron nest bearing from spotter | — |
| /guides/requisition-upgrade-guide | 636 | 12 | 1.89% | 8.5 | 1.01% | 1.87 | iron nest do requisition points carry over | — |
| / | 592 | 3 | 0.51% | 22.3 | 0.44% | 1.14 | iron nest wiki | — |
| /tier-list | 522 | 4 | 0.77% | 11.3 | 0.66% | 1.16 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 483 | 5 | 1.04% | 7.6 | 1.01% | 1.02 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /faq | 456 | 0 | 0.00% | 22.6 | 0.44% | 0.00 | iron nest | 改 title/description |
| /guides/achievements-medals-guide | 383 | 6 | 1.57% | 11.1 | 0.66% | 2.38 | iron nest medals | — |
| /guides/shell-types-ammo-guide | 369 | 1 | 0.27% | 19.5 | 0.66% | 0.41 | iron nest wiki | 改 title/description |
| /guides/cat-companion-guide | 138 | 4 | 2.90% | 4.4 | 1.01% | 2.87 | iron nest cat | — |

