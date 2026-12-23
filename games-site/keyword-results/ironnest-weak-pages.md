# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2306 | 17 | 0.74% | 9.8 | 1.06% | 0.70 | iron nest missions | — |
| /guides/beginner-guide | 2000 | 8 | 0.40% | 16.4 | 0.40% | 0.99 | how to play iron nest | — |
| /guides/controls-guide | 1254 | 9 | 0.72% | 10.0 | 1.06% | 0.68 | iron nest controller | — |
| /guides/loading-aiming-guide | 1244 | 9 | 0.72% | 12.1 | 0.40% | 1.80 | iron nest unload shell | — |
| /guides | 1228 | 7 | 0.57% | 29.3 | — | — | iron nest wiki | 样本不足 |
| /guides/target-spotting-guide | 1182 | 11 | 0.93% | 9.0 | 1.06% | 0.88 | iron nest position report | — |
| /guides/map-measurements-guide | 1105 | 9 | 0.81% | 9.7 | 1.06% | 0.77 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 898 | 9 | 1.00% | 11.2 | 0.40% | 2.49 | iron nest how to calculate flight time | — |
| /guides/requisition-upgrade-guide | 621 | 9 | 1.45% | 8.7 | 1.06% | 1.37 | iron nest requisition | — |
| /faq | 613 | 0 | 0.00% | 19.1 | 0.40% | 0.00 | iron nest | 改 title/description |
| / | 612 | 0 | 0.00% | 22.0 | — | — | iron nest wiki | 样本不足 |
| /guides/achievements-medals-guide | 533 | 10 | 1.88% | 9.3 | 1.06% | 1.78 | iron nest medals | — |
| /guides/reconnaissance-guide | 508 | 6 | 1.18% | 7.7 | 1.06% | 1.12 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /tier-list | 495 | 2 | 0.40% | 12.0 | 0.40% | 1.01 | iron nest artillery ap or he | — |
| /guides/shell-types-ammo-guide | 435 | 1 | 0.23% | 18.1 | 0.40% | 0.57 | drill shell iron nest | — |
| /guides/cat-companion-guide | 150 | 3 | 2.00% | 4.8 | 1.06% | 1.89 | iron nest cat | — |

