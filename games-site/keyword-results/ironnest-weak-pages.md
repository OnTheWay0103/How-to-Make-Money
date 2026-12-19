# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2293 | 17 | 0.74% | 9.6 | 0.89% | 0.83 | iron nest missions | — |
| /guides/beginner-guide | 1908 | 10 | 0.52% | 16.8 | 0.54% | 0.97 | how to play iron nest | — |
| /guides | 1306 | 7 | 0.54% | 28.0 | — | — | iron nest wiki | 样本不足 |
| /guides/controls-guide | 1251 | 9 | 0.72% | 10.0 | 0.89% | 0.81 | iron nest controller | — |
| /guides/loading-aiming-guide | 1079 | 6 | 0.56% | 12.9 | 0.54% | 1.03 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1055 | 8 | 0.76% | 9.3 | 0.89% | 0.85 | iron nest bearing from spotter | — |
| /guides/ballistic-calculator-guide | 795 | 11 | 1.38% | 11.6 | 0.54% | 2.56 | iron nest how to calculate flight time | — |
| /faq | 656 | 0 | 0.00% | 18.5 | 0.54% | 0.00 | iron nest | 改 title/description |
| /guides/requisition-upgrade-guide | 611 | 8 | 1.31% | 8.7 | 0.89% | 1.47 | iron nest requisition console | — |
| / | 606 | 1 | 0.17% | 22.0 | — | — | iron nest wiki | 样本不足 |
| /tier-list | 494 | 3 | 0.61% | 11.8 | 0.54% | 1.12 | iron nest artillery ap or he | — |
| /guides/achievements-medals-guide | 484 | 8 | 1.65% | 9.8 | 0.89% | 1.86 | iron nest medals | — |
| /guides/reconnaissance-guide | 450 | 4 | 0.89% | 7.9 | 0.89% | 1.00 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/shell-types-ammo-guide | 393 | 1 | 0.25% | 19.4 | 0.54% | 0.47 | drill shell iron nest | 改 title/description |
| /guides/cat-companion-guide | 133 | 4 | 3.01% | 4.7 | 0.89% | 3.38 | iron nest cat | — |

