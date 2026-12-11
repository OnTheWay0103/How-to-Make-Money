# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3673 | 25 | 0.68% | 11.4 | 0.64% | 1.06 | nivalis nights | — |
| /guides | 3261 | 17 | 0.52% | 14.0 | 0.64% | 0.81 | nivalis nights character creation | — |
| /guides/beginner-guide | 3199 | 12 | 0.38% | 13.3 | 0.64% | 0.58 | nivalis | — |
| /guides/day-night-cycle-guide | 2573 | 25 | 0.97% | 7.1 | 1.24% | 0.78 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 2078 | 14 | 0.67% | 6.1 | 1.24% | 0.54 | cloudpunk sequel | — |
| /guides/photo-mode-snapshot-quest-guide | 1636 | 36 | 2.20% | 4.9 | 1.24% | 1.77 | nivalis nights snapshot quest | — |
| /guides/best-business-guide | 1206 | 15 | 1.24% | 7.9 | 1.24% | 1.00 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1003 | 32 | 3.19% | 6.1 | 1.24% | 2.56 | nivalis nights honeycomb no customers | — |
| /guides/how-long-to-beat-guide | 995 | 7 | 0.70% | 5.9 | 1.24% | 0.57 | nivalis nights how long to beat | — |
| /guides/cooking-recipes-rotten-food-guide | 929 | 8 | 0.86% | 8.1 | 1.24% | 0.69 | nivalis nights rotten food | — |
| /guides/apartment-customization-guide | 599 | 6 | 1.00% | 8.4 | 1.24% | 0.80 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 573 | 19 | 3.32% | 5.5 | 1.24% | 2.66 | nivalis nights chess | — |
| /tier-list | 539 | 8 | 1.48% | 8.9 | 1.24% | 1.19 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 510 | 10 | 1.96% | 12.3 | 0.64% | 3.05 | nivalis nights secrets | — |
| /guides/manager-restock-guide | 497 | 3 | 0.60% | 11.1 | 0.64% | 0.94 | nivalis nights manager not restocking | — |
| /guides/save-guide | 493 | 2 | 0.41% | 5.9 | 1.24% | 0.33 | nivalis nights save location | 改 title/description |
| /guides/npc-relationships-guide | 428 | 7 | 1.64% | 11.3 | 0.64% | 2.55 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 321 | 4 | 1.25% | 8.3 | 1.24% | 1.00 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 301 | 17 | 5.65% | 9.1 | 1.24% | 4.54 | nivalis nights retirement party | — |
| /faq | 104 | 0 | 0.00% | 30.5 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 101 | 8 | 7.92% | 5.6 | 1.24% | 6.36 | nivalis nights hide and seek | — |

