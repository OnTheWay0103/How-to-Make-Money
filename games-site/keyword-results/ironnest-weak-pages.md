# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 1542 | 15 | 0.97% | 7.4 | 0.89% | 1.09 | how to play iron nest | — |
| /guides/controls-guide | 1055 | 4 | 0.38% | 6.7 | 0.89% | 0.43 | iron nest open window | 改 title/description |
| /guides/story-walkthrough-guide | 950 | 8 | 0.84% | 7.9 | 0.89% | 0.95 | iron nest missions | — |
| /guides/loading-aiming-guide | 909 | 5 | 0.55% | 6.5 | 0.89% | 0.62 | iron nest unload shell | — |
| / | 670 | 17 | 2.54% | 8.7 | 0.89% | 2.85 | iron nest wiki | — |
| /guides | 645 | 6 | 0.93% | 9.6 | 0.89% | 1.04 | iron nest wiki | — |
| /guides/requisition-upgrade-guide | 453 | 16 | 3.53% | 5.3 | 0.89% | 3.97 | iron nest requisition credits | — |
| /guides/map-measurements-guide | 357 | 3 | 0.84% | 7.2 | 0.89% | 0.94 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 324 | 6 | 1.85% | 8.6 | 0.89% | 2.08 | ballistic counter levels list | — |
| /guides/target-spotting-guide | 311 | 1 | 0.32% | 7.5 | 0.89% | 0.36 | iron nest how to triangulate | 改 title/description |
| /tier-list | 235 | 2 | 0.85% | 8.1 | 0.89% | 0.96 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 192 | 3 | 1.56% | 5.7 | 0.89% | 1.75 | iron nest recon plane | — |

