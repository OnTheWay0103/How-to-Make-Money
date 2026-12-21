# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2329 | 17 | 0.73% | 9.7 | 1.05% | 0.69 | iron nest missions | — |
| /guides/beginner-guide | 1931 | 10 | 0.52% | 16.8 | 0.56% | 0.93 | how to play iron nest | — |
| /guides | 1264 | 7 | 0.55% | 28.7 | — | — | iron nest wiki | 样本不足 |
| /guides/loading-aiming-guide | 1141 | 7 | 0.61% | 12.6 | 0.56% | 1.10 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1120 | 11 | 0.98% | 9.1 | 1.05% | 0.93 | iron nest bearing from spotter | — |
| /guides/map-measurements-guide | 1055 | 7 | 0.66% | 9.8 | 1.05% | 0.63 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 844 | 10 | 1.18% | 11.4 | 0.56% | 2.13 | iron nest how to calculate flight time | — |
| /faq | 640 | 0 | 0.00% | 18.7 | 0.56% | 0.00 | iron nest | 改 title/description |
| / | 609 | 0 | 0.00% | 22.1 | — | — | iron nest wiki | 样本不足 |
| /guides/requisition-upgrade-guide | 606 | 8 | 1.32% | 8.8 | 1.05% | 1.25 | iron nest requisition | — |
| /tier-list | 506 | 3 | 0.59% | 11.8 | 0.56% | 1.07 | iron nest artillery ap or he | — |
| /guides/achievements-medals-guide | 491 | 8 | 1.63% | 9.6 | 1.05% | 1.55 | iron nest medals | — |
| /guides/reconnaissance-guide | 475 | 5 | 1.05% | 7.9 | 1.05% | 1.00 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/shell-types-ammo-guide | 415 | 1 | 0.24% | 18.5 | 0.56% | 0.43 | drill shell iron nest | 改 title/description |
| /guides/cat-companion-guide | 139 | 4 | 2.88% | 4.7 | 1.05% | 2.73 | iron nest cat | — |

