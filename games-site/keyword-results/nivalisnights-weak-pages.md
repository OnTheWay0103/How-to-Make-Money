# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3591 | 17 | 0.47% | 11.6 | 1.11% | 0.42 | nivalis nights | 改 title/description |
| /guides | 3209 | 13 | 0.41% | 14.3 | 1.11% | 0.36 | nivalis nights character creation | 改 title/description |
| /guides/beginner-guide | 3013 | 7 | 0.23% | 13.8 | 1.11% | 0.21 | nivalis | 改 title/description |
| /guides/day-night-cycle-guide | 2416 | 23 | 0.95% | 7.3 | 1.06% | 0.90 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1840 | 11 | 0.60% | 6.1 | 1.06% | 0.57 | cloudpunk sequel | — |
| /guides/photo-mode-snapshot-quest-guide | 1737 | 29 | 1.67% | 5.1 | 1.06% | 1.58 | nivalis nights snapshot quest | — |
| /guides/best-business-guide | 1087 | 11 | 1.01% | 8.2 | 1.06% | 0.96 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1035 | 30 | 2.90% | 6.1 | 1.06% | 2.74 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 927 | 6 | 0.65% | 8.4 | 1.06% | 0.61 | nivalis nights rotten food | — |
| /guides/how-long-to-beat-guide | 831 | 5 | 0.60% | 5.9 | 1.06% | 0.57 | nivalis nights how long to beat | — |
| /guides/apartment-customization-guide | 635 | 7 | 1.10% | 8.5 | 1.06% | 1.04 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 557 | 15 | 2.69% | 5.5 | 1.06% | 2.55 | nivalis nights chess | — |
| /guides/greenhouse-guide | 541 | 11 | 2.03% | 11.0 | 1.11% | 1.83 | nivalis nights greenhouse guide | — |
| /tier-list | 522 | 7 | 1.34% | 9.0 | 1.06% | 1.27 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 499 | 10 | 2.00% | 12.6 | 1.11% | 1.80 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 480 | 3 | 0.63% | 5.9 | 1.06% | 0.59 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 399 | 7 | 1.75% | 11.8 | 1.11% | 1.57 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 345 | 3 | 0.87% | 8.1 | 1.06% | 0.82 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 313 | 19 | 6.07% | 9.0 | 1.06% | 5.74 | nivalis nights retirement party | — |
| /faq | 119 | 0 | 0.00% | 27.5 | — | — | is nivalis nights multiplayer | 样本不足 |
| /guides/hide-and-seek-quest-guide | 108 | 8 | 7.41% | 5.5 | 1.06% | 7.01 | nivalis nights hide and seek | — |

