# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3622 | 25 | 0.69% | 11.5 | 0.64% | 1.07 | nivalis nights | — |
| /guides | 3246 | 18 | 0.55% | 14.0 | 0.64% | 0.86 | nivalis nights character creation | — |
| /guides/beginner-guide | 3159 | 11 | 0.35% | 13.4 | 0.64% | 0.54 | nivalis | — |
| /guides/day-night-cycle-guide | 2562 | 24 | 0.94% | 7.1 | 1.25% | 0.75 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 2016 | 14 | 0.69% | 6.1 | 1.25% | 0.56 | cloudpunk sequel | — |
| /guides/photo-mode-snapshot-quest-guide | 1656 | 36 | 2.17% | 5.0 | 1.25% | 1.74 | nivalis nights snapshot quest | — |
| /guides/best-business-guide | 1173 | 15 | 1.28% | 7.9 | 1.25% | 1.02 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 998 | 31 | 3.11% | 6.1 | 1.25% | 2.49 | nivalis nights honeycomb no customers | — |
| /guides/how-long-to-beat-guide | 930 | 5 | 0.54% | 5.9 | 1.25% | 0.43 | nivalis nights how long to beat | 改 title/description |
| /guides/cooking-recipes-rotten-food-guide | 917 | 8 | 0.87% | 8.2 | 1.25% | 0.70 | nivalis nights rotten food | — |
| /guides/apartment-customization-guide | 603 | 6 | 1.00% | 8.5 | 1.25% | 0.80 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 573 | 20 | 3.49% | 5.3 | 1.25% | 2.79 | nivalis nights chess | — |
| /tier-list | 533 | 8 | 1.50% | 8.9 | 1.25% | 1.20 | nivalis nights making money | — |
| /guides/manager-restock-guide | 505 | 3 | 0.59% | 11.0 | 0.64% | 0.93 | nivalis nights venue supply target | — |
| /guides/save-guide | 503 | 3 | 0.60% | 5.9 | 1.25% | 0.48 | nivalis nights save location | 改 title/description |
| /guides/hidden-locations-guide | 498 | 11 | 2.21% | 12.4 | 0.64% | 3.44 | nivalis nights secrets | — |
| /guides/npc-relationships-guide | 419 | 7 | 1.67% | 11.4 | 0.64% | 2.60 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 328 | 4 | 1.22% | 8.3 | 1.25% | 0.98 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 302 | 18 | 5.96% | 9.0 | 1.25% | 4.77 | nivalis nights retirement party | — |
| /faq | 107 | 0 | 0.00% | 29.8 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 102 | 8 | 7.84% | 5.6 | 1.25% | 6.28 | nivalis nights hide and seek | — |

