# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough-guide | 2254 | 15 | 0.67% | 9.6 | 1.03% | 0.64 | iron nest missions | — |
| /guides/beginner-guide | 2122 | 10 | 0.47% | 15.4 | 0.65% | 0.72 | how to play iron nest | — |
| /guides | 1371 | 7 | 0.51% | 26.4 | 0.49% | 1.05 | iron nest wiki | — |
| /guides/controls-guide | 1294 | 7 | 0.54% | 9.8 | 1.03% | 0.52 | iron nest controller | — |
| /guides/loading-aiming-guide | 1072 | 7 | 0.65% | 12.5 | 0.65% | 1.00 | iron nest unload shell | — |
| /guides/target-spotting-guide | 1016 | 10 | 0.98% | 8.8 | 1.03% | 0.95 | iron nest bearing from spotter | — |
| /guides/requisition-upgrade-guide | 632 | 13 | 2.06% | 8.6 | 1.03% | 1.99 | iron nest do requisition points carry over | — |
| / | 615 | 3 | 0.49% | 21.9 | 0.49% | 1.00 | iron nest wiki | — |
| /tier-list | 525 | 4 | 0.76% | 11.2 | 0.65% | 1.17 | iron nest artillery ap or he | — |
| /guides/reconnaissance-guide | 463 | 5 | 1.08% | 7.6 | 1.03% | 1.05 | iron nest recon flight | — |
| /faq | 434 | 0 | 0.00% | 23.5 | 0.49% | 0.00 | iron nest | 改 title/description |
| /guides/achievements-medals-guide | 375 | 6 | 1.60% | 11.2 | 0.65% | 2.45 | iron nest medals | — |
| /guides/shell-types-ammo-guide | 366 | 1 | 0.27% | 19.6 | 0.65% | 0.42 | iron nest wiki | 改 title/description |
| /guides/cat-companion-guide | 143 | 4 | 2.80% | 4.4 | 1.03% | 2.71 | iron nest cat | — |

