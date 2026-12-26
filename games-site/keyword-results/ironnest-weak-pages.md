# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2193 | 15 | 0.68% | 9.9 | 0.96% | 0.72 | iron nest missions | — |
| /guides/beginner-guide | 2042 | 8 | 0.39% | 15.9 | 0.42% | 0.92 | how to play iron nest heavy turret simulator | — |
| /guides/target-spotting-guide | 1323 | 9 | 0.68% | 8.7 | 0.96% | 0.71 | iron nest position report | — |
| /guides/loading-aiming-guide | 1282 | 9 | 0.70% | 12.0 | 0.42% | 1.65 | iron nest unload shell | — |
| /guides/controls-guide | 1248 | 11 | 0.88% | 9.9 | 0.96% | 0.92 | iron nest controller | — |
| /guides | 1177 | 6 | 0.51% | 29.9 | — | — | iron nest wiki | 样本不足 |
| /guides/map-measurements-guide | 1166 | 12 | 1.03% | 9.5 | 0.96% | 1.08 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 936 | 7 | 0.75% | 11.1 | 0.42% | 1.76 | iron nest how to calculate flight time | — |
| /guides/requisition-upgrade-guide | 655 | 5 | 0.76% | 8.4 | 0.96% | 0.80 | iron nest requisition console | — |
| / | 610 | 0 | 0.00% | 22.0 | — | — | iron nest wiki | 样本不足 |
| /guides/achievements-medals-guide | 578 | 12 | 2.08% | 9.0 | 0.96% | 2.17 | iron nest medals | — |
| /faq | 573 | 0 | 0.00% | 19.8 | 0.42% | 0.00 | iron nest | 改 title/description |
| /guides/reconnaissance-guide | 508 | 6 | 1.18% | 7.8 | 0.96% | 1.24 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /tier-list | 486 | 2 | 0.41% | 12.1 | 0.42% | 0.97 | iron nest artillery ap or he | — |
| /guides/shell-types-ammo-guide | 457 | 2 | 0.44% | 17.6 | 0.42% | 1.03 | drill shell iron nest | — |
| /guides/cat-companion-guide | 159 | 2 | 1.26% | 5.0 | 0.96% | 1.32 | iron nest cat | — |

