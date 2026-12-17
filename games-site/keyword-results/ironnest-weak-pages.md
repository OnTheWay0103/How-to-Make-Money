# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2285 | 17 | 0.74% | 9.5 | 1.01% | 0.74 | iron nest missions | — |
| /guides/beginner-guide | 1831 | 10 | 0.55% | 17.1 | 0.58% | 0.95 | how to play iron nest | — |
| /guides | 1325 | 8 | 0.60% | 27.5 | — | — | iron nest wiki | 样本不足 |
| /guides/loading-aiming-guide | 1043 | 7 | 0.67% | 12.9 | 0.58% | 1.16 | iron nest unload shell | — |
| /guides/target-spotting-guide | 993 | 10 | 1.01% | 9.2 | 1.01% | 1.00 | iron nest bearing from spotter | — |
| /guides/ballistic-calculator-guide | 782 | 12 | 1.53% | 11.7 | 0.58% | 2.66 | iron nest how to calculate flight time | — |
| /faq | 654 | 0 | 0.00% | 18.6 | 0.58% | 0.00 | iron nest | 改 title/description |
| /guides/requisition-upgrade-guide | 598 | 8 | 1.34% | 8.8 | 1.01% | 1.33 | iron nest requisition console | — |
| / | 586 | 1 | 0.17% | 22.5 | — | — | iron nest wiki | 样本不足 |
| /tier-list | 493 | 3 | 0.61% | 11.8 | 0.58% | 1.05 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 463 | 4 | 0.86% | 7.8 | 1.01% | 0.86 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/shell-types-ammo-guide | 372 | 0 | 0.00% | 19.8 | 0.58% | 0.00 | iron nest wiki | 改 title/description |
| /guides/cat-companion-guide | 130 | 4 | 3.08% | 4.5 | 1.01% | 3.06 | iron nest cat | — |

