# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2017 | 19 | 0.94% | 9.5 | 0.99% | 0.95 | how to play iron nest | — |
| /guides/story-walkthrough-guide | 1975 | 15 | 0.76% | 7.7 | 0.99% | 0.77 | iron nest missions | — |
| /guides/controls-guide | 1184 | 8 | 0.68% | 6.5 | 0.99% | 0.68 | iron nest controller | — |
| /guides/loading-aiming-guide | 1050 | 7 | 0.67% | 7.4 | 0.99% | 0.67 | iron nest unload shell | — |
| /guides/target-spotting-guide | 978 | 10 | 1.02% | 7.0 | 0.99% | 1.03 | iron nest bearing from spotter | — |
| /guides | 961 | 6 | 0.62% | 15.6 | 0.43% | 1.45 | iron nest lore | — |
| /guides/map-measurements-guide | 892 | 6 | 0.67% | 7.5 | 0.99% | 0.68 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 674 | 12 | 1.78% | 7.9 | 0.99% | 1.80 | iron nest how to calculate flight time | — |
| /guides/requisition-upgrade-guide | 556 | 16 | 2.88% | 5.8 | 0.99% | 2.91 | iron nest do requisition points carry over | — |
| /tier-list | 505 | 5 | 0.99% | 7.5 | 0.99% | 1.00 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 475 | 6 | 1.26% | 6.0 | 0.99% | 1.28 | iron nest recon plane | — |
| /faq | 321 | 0 | 0.00% | 13.3 | 0.43% | 0.00 | iron nest | 改 title/description |
| /guides/achievements-medals-guide | 249 | 4 | 1.61% | 8.1 | 0.99% | 1.62 | iron nest medals | — |
| /guides/shell-types-ammo-guide | 233 | 1 | 0.43% | 12.8 | 0.43% | 1.00 | iron nest wiki | — |
| /guides/crew-stations-guide | 151 | 0 | 0.00% | 8.5 | 0.99% | 0.00 | where is it located? | 改 title/description |
| /guides/cat-companion-guide | 150 | 4 | 2.67% | 4.1 | 0.99% | 2.69 | iron nest cat | — |

