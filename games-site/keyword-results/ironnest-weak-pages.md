# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2307 | 17 | 0.74% | 9.6 | 1.09% | 0.67 | iron nest missions | — |
| /guides/beginner-guide | 1863 | 10 | 0.54% | 17.0 | 0.55% | 0.98 | how to play iron nest | — |
| /guides | 1319 | 8 | 0.61% | 27.8 | — | — | iron nest wiki | 样本不足 |
| /guides/loading-aiming-guide | 1070 | 6 | 0.56% | 13.0 | 0.55% | 1.02 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1039 | 8 | 0.77% | 9.3 | 1.09% | 0.70 | iron nest bearing from spotter | — |
| /guides/ballistic-calculator-guide | 791 | 12 | 1.52% | 11.6 | 0.55% | 2.76 | iron nest how to calculate flight time | — |
| /faq | 662 | 0 | 0.00% | 18.4 | 0.55% | 0.00 | iron nest | 改 title/description |
| / | 604 | 1 | 0.17% | 22.0 | — | — | iron nest wiki | 样本不足 |
| /guides/requisition-upgrade-guide | 595 | 8 | 1.34% | 8.9 | 1.09% | 1.23 | iron nest requisition console | — |
| /tier-list | 492 | 3 | 0.61% | 11.8 | 0.55% | 1.11 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 457 | 5 | 1.09% | 7.9 | 1.09% | 1.00 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/shell-types-ammo-guide | 388 | 0 | 0.00% | 19.5 | 0.55% | 0.00 | drill shell iron nest | 改 title/description |
| /guides/cat-companion-guide | 136 | 4 | 2.94% | 4.7 | 1.09% | 2.69 | iron nest cat | — |

