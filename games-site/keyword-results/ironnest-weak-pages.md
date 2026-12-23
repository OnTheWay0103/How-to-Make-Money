# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2342 | 17 | 0.73% | 9.7 | 0.98% | 0.74 | iron nest missions | — |
| /guides/beginner-guide | 1971 | 9 | 0.46% | 16.6 | 0.43% | 1.06 | how to play iron nest | — |
| /guides/controls-guide | 1254 | 9 | 0.72% | 10.0 | 0.98% | 0.73 | iron nest controller | — |
| /guides | 1245 | 7 | 0.56% | 29.0 | — | — | iron nest wiki | 样本不足 |
| /guides/loading-aiming-guide | 1200 | 10 | 0.83% | 12.3 | 0.43% | 1.94 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1158 | 11 | 0.95% | 9.0 | 0.98% | 0.97 | iron nest position report | — |
| /guides/map-measurements-guide | 1090 | 8 | 0.73% | 9.7 | 0.98% | 0.75 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 875 | 9 | 1.03% | 11.3 | 0.43% | 2.40 | iron nest how to calculate flight time | — |
| /faq | 626 | 0 | 0.00% | 18.9 | 0.43% | 0.00 | iron nest | 改 title/description |
| /guides/requisition-upgrade-guide | 616 | 8 | 1.30% | 8.7 | 0.98% | 1.32 | iron nest requisition | — |
| / | 612 | 0 | 0.00% | 22.1 | — | — | iron nest wiki | 样本不足 |
| /guides/achievements-medals-guide | 511 | 8 | 1.57% | 9.5 | 0.98% | 1.59 | iron nest medals | — |
| /tier-list | 498 | 2 | 0.40% | 11.9 | 0.43% | 0.94 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 493 | 5 | 1.01% | 7.8 | 0.98% | 1.03 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/shell-types-ammo-guide | 425 | 1 | 0.24% | 18.3 | 0.43% | 0.55 | drill shell iron nest | — |
| /guides/cat-companion-guide | 150 | 4 | 2.67% | 4.8 | 0.98% | 2.72 | iron nest cat | — |

