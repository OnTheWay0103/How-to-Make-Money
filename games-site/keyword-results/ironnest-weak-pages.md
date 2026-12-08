# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2050 | 15 | 0.73% | 8.0 | 1.03% | 0.71 | iron nest missions | — |
| /guides/controls-guide | 1169 | 7 | 0.60% | 6.6 | 1.03% | 0.58 | iron nest controller | — |
| /guides/loading-aiming-guide | 1033 | 5 | 0.48% | 8.3 | 1.03% | 0.47 | iron nest unload shell | 改 title/description |
| /guides | 1019 | 7 | 0.69% | 17.6 | 0.54% | 1.28 | iron nest lore | — |
| /guides/target-spotting-guide | 965 | 10 | 1.04% | 7.3 | 1.03% | 1.01 | iron nest bearing from spotter | — |
| /guides/map-measurements-guide | 907 | 6 | 0.66% | 7.9 | 1.03% | 0.64 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 680 | 13 | 1.91% | 8.3 | 1.03% | 1.86 | iron nest how to calculate flight time | — |
| /guides/requisition-upgrade-guide | 592 | 16 | 2.70% | 6.1 | 1.03% | 2.63 | iron nest do requisition points carry over | — |
| / | 506 | 4 | 0.79% | 12.3 | 0.54% | 1.47 | iron nest wiki | — |
| /tier-list | 491 | 5 | 1.02% | 8.0 | 1.03% | 0.99 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 456 | 5 | 1.10% | 5.9 | 1.03% | 1.07 | iron nest recon flight | — |
| /faq | 349 | 0 | 0.00% | 15.8 | 0.54% | 0.00 | iron nest | 改 title/description |
| /guides/achievements-medals-guide | 305 | 5 | 1.64% | 8.9 | 1.03% | 1.60 | iron nest medals | — |
| /guides/shell-types-ammo-guide | 259 | 1 | 0.39% | 13.8 | 0.54% | 0.72 | iron nest wiki | — |
| /guides/cat-companion-guide | 147 | 4 | 2.72% | 4.1 | 1.03% | 2.65 | iron nest cat | — |
| /guides/crew-stations-guide | 140 | 0 | 0.00% | 9.0 | 1.03% | 0.00 | where is it located? | 改 title/description |

