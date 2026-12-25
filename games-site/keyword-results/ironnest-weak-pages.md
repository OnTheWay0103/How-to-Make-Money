# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2235 | 16 | 0.72% | 9.9 | 0.92% | 0.78 | iron nest missions | — |
| /guides/beginner-guide | 2023 | 8 | 0.40% | 16.3 | 0.40% | 0.99 | how to play iron nest heavy turret simulator | — |
| /guides/target-spotting-guide | 1286 | 9 | 0.70% | 8.7 | 0.92% | 0.76 | iron nest position report | — |
| /guides/loading-aiming-guide | 1266 | 9 | 0.71% | 12.0 | 0.40% | 1.77 | iron nest unload shell | — |
| /guides/controls-guide | 1248 | 11 | 0.88% | 9.9 | 0.92% | 0.96 | iron nest controller | — |
| /guides | 1202 | 6 | 0.50% | 29.6 | — | — | iron nest wiki | 样本不足 |
| /guides/map-measurements-guide | 1134 | 10 | 0.88% | 9.7 | 0.92% | 0.96 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 925 | 7 | 0.76% | 11.1 | 0.40% | 1.89 | iron nest how to calculate flight time | — |
| /guides/requisition-upgrade-guide | 632 | 6 | 0.95% | 8.5 | 0.92% | 1.04 | iron nest requisition console | — |
| / | 616 | 0 | 0.00% | 22.0 | — | — | iron nest wiki | 样本不足 |
| /faq | 585 | 0 | 0.00% | 19.6 | 0.40% | 0.00 | iron nest | 改 title/description |
| /guides/achievements-medals-guide | 571 | 12 | 2.10% | 9.0 | 0.92% | 2.30 | iron nest medals | — |
| /guides/reconnaissance-guide | 499 | 6 | 1.20% | 7.8 | 0.92% | 1.31 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /tier-list | 493 | 2 | 0.41% | 12.1 | 0.40% | 1.01 | iron nest artillery ap or he | — |
| /guides/shell-types-ammo-guide | 449 | 1 | 0.22% | 17.8 | 0.40% | 0.56 | drill shell iron nest | — |
| /guides/cat-companion-guide | 162 | 3 | 1.85% | 4.9 | 0.92% | 2.02 | iron nest cat | — |

