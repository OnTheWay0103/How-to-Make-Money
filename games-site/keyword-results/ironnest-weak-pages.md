# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2273 | 16 | 0.70% | 9.5 | 1.02% | 0.69 | iron nest missions | — |
| /guides/beginner-guide | 2163 | 11 | 0.51% | 15.0 | 0.55% | 0.93 | how to play iron nest | — |
| /guides | 1382 | 7 | 0.51% | 26.1 | 0.48% | 1.06 | iron nest wiki | — |
| /guides/controls-guide | 1306 | 7 | 0.54% | 9.8 | 1.02% | 0.52 | iron nest controller | — |
| /guides/loading-aiming-guide | 1098 | 6 | 0.55% | 12.3 | 0.55% | 1.00 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1024 | 10 | 0.98% | 8.7 | 1.02% | 0.96 | iron nest bearing from spotter | — |
| /guides/requisition-upgrade-guide | 638 | 14 | 2.19% | 8.6 | 1.02% | 2.15 | iron nest do requisition points carry over | — |
| / | 625 | 3 | 0.48% | 21.5 | 0.48% | 1.00 | iron nest wiki | — |
| /tier-list | 542 | 4 | 0.74% | 11.0 | 0.55% | 1.35 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 469 | 5 | 1.07% | 7.6 | 1.02% | 1.04 | iron nest recon flight | — |
| /faq | 432 | 0 | 0.00% | 23.3 | 0.48% | 0.00 | iron nest | 改 title/description |
| /guides/achievements-medals-guide | 365 | 6 | 1.64% | 11.3 | 0.55% | 3.01 | iron nest medals | — |
| /guides/shell-types-ammo-guide | 359 | 1 | 0.28% | 19.7 | 0.55% | 0.51 | iron nest wiki | — |
| /guides/cat-companion-guide | 148 | 4 | 2.70% | 4.4 | 1.02% | 2.65 | iron nest cat | — |

