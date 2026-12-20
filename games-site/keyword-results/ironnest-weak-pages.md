# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2300 | 16 | 0.70% | 9.7 | 0.87% | 0.80 | iron nest missions | — |
| /guides/beginner-guide | 1912 | 10 | 0.52% | 16.8 | 0.53% | 0.98 | how to play iron nest | — |
| /guides | 1285 | 7 | 0.54% | 28.3 | — | — | iron nest wiki | 样本不足 |
| /guides/loading-aiming-guide | 1112 | 6 | 0.54% | 12.7 | 0.53% | 1.02 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1078 | 8 | 0.74% | 9.2 | 0.87% | 0.85 | iron nest bearing from spotter | — |
| /guides/map-measurements-guide | 1027 | 8 | 0.78% | 9.9 | 0.87% | 0.90 | iron nest compass | — |
| /guides/ballistic-calculator-guide | 823 | 11 | 1.34% | 11.5 | 0.53% | 2.52 | iron nest how to calculate flight time | — |
| /faq | 650 | 0 | 0.00% | 18.5 | 0.53% | 0.00 | iron nest | 改 title/description |
| /guides/requisition-upgrade-guide | 614 | 8 | 1.30% | 8.7 | 0.87% | 1.50 | iron nest requisition console | — |
| / | 607 | 0 | 0.00% | 22.0 | — | — | iron nest wiki | 样本不足 |
| /tier-list | 502 | 3 | 0.60% | 11.7 | 0.53% | 1.12 | iron nest artillery ap or he | — |
| /guides/achievements-medals-guide | 490 | 8 | 1.63% | 9.7 | 0.87% | 1.88 | iron nest medals | — |
| /guides/reconnaissance-guide | 460 | 4 | 0.87% | 7.9 | 0.87% | 1.00 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/shell-types-ammo-guide | 404 | 1 | 0.25% | 19.1 | 0.53% | 0.47 | drill shell iron nest | 改 title/description |
| /guides/cat-companion-guide | 138 | 4 | 2.90% | 4.7 | 0.87% | 3.33 | iron nest cat | — |

