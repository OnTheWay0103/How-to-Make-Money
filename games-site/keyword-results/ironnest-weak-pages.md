# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2210 | 15 | 0.68% | 9.1 | 1.00% | 0.68 | iron nest missions | — |
| /guides/beginner-guide | 2114 | 12 | 0.57% | 13.8 | 0.57% | 1.00 | how to play iron nest | — |
| /guides | 1287 | 7 | 0.54% | 24.4 | — | — | iron nest lore | 样本不足 |
| /guides/controls-guide | 1274 | 6 | 0.47% | 9.2 | 1.00% | 0.47 | iron nest controller | 改 title/description |
| /guides/loading-aiming-guide | 1110 | 5 | 0.45% | 11.1 | 0.57% | 0.79 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1005 | 10 | 1.00% | 8.3 | 1.00% | 1.00 | iron nest bearing from spotter | — |
| /guides/map-measurements-guide | 974 | 6 | 0.62% | 9.4 | 1.00% | 0.62 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 739 | 12 | 1.62% | 10.0 | 1.00% | 1.63 | iron nest how to calculate flight time | — |
| /guides/requisition-upgrade-guide | 628 | 15 | 2.39% | 7.3 | 1.00% | 2.40 | iron nest do requisition points carry over | — |
| / | 586 | 4 | 0.68% | 18.9 | 0.57% | 1.20 | iron nest wiki | — |
| /guides/reconnaissance-guide | 475 | 5 | 1.05% | 7.3 | 1.00% | 1.06 | iron nest recon flight | — |
| /faq | 414 | 0 | 0.00% | 21.2 | — | — | iron nest | 样本不足 |
| /guides/achievements-medals-guide | 348 | 5 | 1.44% | 11.0 | 0.57% | 2.53 | iron nest medals | — |
| /guides/shell-types-ammo-guide | 329 | 1 | 0.30% | 18.8 | 0.57% | 0.54 | iron nest wiki | — |
| /guides/cat-companion-guide | 151 | 4 | 2.65% | 4.4 | 1.00% | 2.66 | iron nest cat | — |
| /guides/crew-stations-guide | 137 | 0 | 0.00% | 9.6 | 1.00% | 0.00 | where is it located? | 改 title/description |

