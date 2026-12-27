# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2156 | 17 | 0.79% | 10.0 | 0.95% | 0.83 | iron nest missions | — |
| /guides/beginner-guide | 2041 | 8 | 0.39% | 15.9 | 0.43% | 0.92 | how to play iron nest heavy turret simulator | — |
| /guides/target-spotting-guide | 1342 | 12 | 0.89% | 8.7 | 0.95% | 0.94 | iron nest bearing from spotter | — |
| /guides/loading-aiming-guide | 1304 | 9 | 0.69% | 11.8 | 0.43% | 1.61 | iron nest unload shell | — |
| /guides/controls-guide | 1248 | 11 | 0.88% | 9.9 | 0.95% | 0.92 | iron nest controller | — |
| /guides/map-measurements-guide | 1183 | 12 | 1.01% | 9.5 | 0.95% | 1.06 | iron nest compass | — |
| /guides | 1159 | 7 | 0.60% | 30.1 | — | — | iron nest wiki | 样本不足 |
| /guides/ballistic-calculator-guide | 933 | 7 | 0.75% | 11.0 | 0.43% | 1.75 | iron nest how to calculate flight time | — |
| /guides/requisition-upgrade-guide | 671 | 7 | 1.04% | 8.3 | 0.95% | 1.09 | iron nest requisition console | — |
| / | 610 | 0 | 0.00% | 21.9 | — | — | iron nest wiki | 样本不足 |
| /guides/achievements-medals-guide | 581 | 11 | 1.89% | 9.0 | 0.95% | 1.98 | iron nest medals | — |
| /guides/reconnaissance-guide | 514 | 6 | 1.17% | 7.8 | 0.95% | 1.22 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /tier-list | 485 | 2 | 0.41% | 12.2 | 0.43% | 0.96 | iron nest artillery ap or he | — |
| /guides/shell-types-ammo-guide | 467 | 2 | 0.43% | 17.4 | 0.43% | 1.00 | drill shell iron nest | — |
| /guides/cat-companion-guide | 161 | 1 | 0.62% | 5.0 | 0.95% | 0.65 | iron nest cat | — |

