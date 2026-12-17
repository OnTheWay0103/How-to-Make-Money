# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3588 | 14 | 0.39% | 11.7 | 0.56% | 0.70 | nivalis nights | — |
| /guides | 3338 | 13 | 0.39% | 14.3 | 0.56% | 0.70 | nivalis nights character creation | — |
| /guides/beginner-guide | 3083 | 9 | 0.29% | 13.8 | 0.56% | 0.52 | cyberpunk restaurant game | — |
| /guides/day-night-cycle-guide | 2379 | 23 | 0.97% | 7.4 | 1.01% | 0.96 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 1845 | 27 | 1.46% | 5.0 | 1.01% | 1.45 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1770 | 6 | 0.34% | 6.2 | 1.01% | 0.34 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1092 | 11 | 1.01% | 8.3 | 1.01% | 1.00 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1046 | 26 | 2.49% | 6.2 | 1.01% | 2.46 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 919 | 4 | 0.44% | 8.8 | 1.01% | 0.43 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 766 | 5 | 0.65% | 5.9 | 1.01% | 0.65 | nivalis nights how long to beat | — |
| /guides/apartment-customization-guide | 622 | 5 | 0.80% | 8.6 | 1.01% | 0.79 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 543 | 13 | 2.39% | 5.5 | 1.01% | 2.37 | nivalis nights chess | — |
| /guides/manager-restock-guide | 539 | 3 | 0.56% | 11.0 | 0.56% | 1.00 | nivalis nights manager not restocking | — |
| /guides/greenhouse-guide | 538 | 10 | 1.86% | 11.1 | 0.56% | 3.34 | nivalis nights greenhouse guide | — |
| /tier-list | 492 | 5 | 1.02% | 9.6 | 1.01% | 1.00 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 482 | 9 | 1.87% | 12.9 | 0.56% | 3.35 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 473 | 3 | 0.63% | 5.9 | 1.01% | 0.63 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 396 | 7 | 1.77% | 12.0 | 0.56% | 3.18 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 357 | 4 | 1.12% | 8.0 | 1.01% | 1.11 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 317 | 20 | 6.31% | 8.9 | 1.01% | 6.24 | nivalis nights retirement party | — |
| /faq | 116 | 0 | 0.00% | 28.1 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 109 | 8 | 7.34% | 5.4 | 1.01% | 7.25 | nivalis nights hide and seek | — |

