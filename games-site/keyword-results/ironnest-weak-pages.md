# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2232 | 15 | 0.67% | 9.5 | 1.00% | 0.67 | iron nest missions | — |
| /guides/beginner-guide | 1941 | 9 | 0.46% | 16.3 | 0.58% | 0.80 | how to play iron nest | — |
| /guides | 1329 | 7 | 0.53% | 26.9 | 0.51% | 1.04 | iron nest wiki | — |
| /guides/loading-aiming-guide | 1037 | 6 | 0.58% | 12.8 | 0.58% | 1.00 | iron nest unload shell | — |
| /guides/target-spotting-guide | 998 | 10 | 1.00% | 9.0 | 1.00% | 1.00 | iron nest bearing from spotter | — |
| /guides/requisition-upgrade-guide | 637 | 12 | 1.88% | 8.6 | 1.00% | 1.88 | iron nest do requisition points carry over | — |
| / | 594 | 3 | 0.51% | 22.2 | 0.51% | 1.00 | iron nest wiki | — |
| /faq | 510 | 0 | 0.00% | 21.1 | 0.51% | 0.00 | iron nest | 改 title/description |
| /tier-list | 496 | 3 | 0.60% | 11.6 | 0.58% | 1.05 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 469 | 4 | 0.85% | 7.8 | 1.00% | 0.85 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/achievements-medals-guide | 389 | 6 | 1.54% | 11.0 | 0.58% | 2.67 | iron nest medals | — |
| /guides/shell-types-ammo-guide | 370 | 1 | 0.27% | 19.7 | 0.58% | 0.47 | iron nest wiki | 改 title/description |
| /guides/cat-companion-guide | 126 | 4 | 3.17% | 4.5 | 1.00% | 3.17 | iron nest cat | — |

