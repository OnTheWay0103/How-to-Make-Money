# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2252 | 16 | 0.71% | 9.5 | 0.92% | 0.77 | iron nest missions | — |
| /guides/beginner-guide | 1874 | 10 | 0.53% | 16.7 | 0.53% | 1.00 | how to play iron nest | — |
| /guides | 1314 | 9 | 0.68% | 27.2 | — | — | iron nest wiki | 样本不足 |
| /guides/loading-aiming-guide | 1038 | 6 | 0.58% | 12.8 | 0.53% | 1.08 | iron nest unload shell | — |
| /guides/target-spotting-guide | 978 | 9 | 0.92% | 9.1 | 0.92% | 1.00 | iron nest bearing from spotter | — |
| /guides/requisition-upgrade-guide | 621 | 9 | 1.45% | 8.7 | 0.92% | 1.57 | iron nest requisition console | — |
| / | 589 | 2 | 0.34% | 22.4 | — | — | iron nest wiki | 样本不足 |
| /faq | 564 | 0 | 0.00% | 19.9 | 0.53% | 0.00 | iron nest | 改 title/description |
| /tier-list | 489 | 3 | 0.61% | 11.8 | 0.53% | 1.15 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 455 | 4 | 0.88% | 7.9 | 0.92% | 0.96 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/shell-types-ammo-guide | 368 | 0 | 0.00% | 19.8 | 0.53% | 0.00 | iron nest wiki | 改 title/description |
| /guides/cat-companion-guide | 129 | 4 | 3.10% | 4.3 | 0.92% | 3.37 | iron nest cat | — |

