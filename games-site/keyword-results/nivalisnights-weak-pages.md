# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3758 | 25 | 0.67% | 11.3 | 0.63% | 1.05 | nivalis nights | — |
| /guides | 3309 | 17 | 0.51% | 13.8 | 0.63% | 0.81 | nivalis nights character creation | — |
| /guides/beginner-guide | 3269 | 14 | 0.43% | 13.1 | 0.63% | 0.68 | nivalis | — |
| /guides/day-night-cycle-guide | 2670 | 27 | 1.01% | 6.9 | 1.28% | 0.79 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 2128 | 14 | 0.66% | 6.1 | 1.28% | 0.51 | cloudpunk sequel | — |
| /guides/photo-mode-snapshot-quest-guide | 1610 | 35 | 2.17% | 4.9 | 1.28% | 1.70 | nivalis nights snapshot quest | — |
| /guides/best-business-guide | 1243 | 16 | 1.29% | 7.8 | 1.28% | 1.01 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1013 | 32 | 3.16% | 6.1 | 1.28% | 2.47 | nivalis nights honeycomb no customers | — |
| /guides/how-long-to-beat-guide | 999 | 8 | 0.80% | 5.8 | 1.28% | 0.63 | nivalis nights how long to beat | — |
| /guides/cooking-recipes-rotten-food-guide | 946 | 8 | 0.85% | 8.0 | 1.28% | 0.66 | nivalis nights rotten food | — |
| /guides/apartment-customization-guide | 599 | 7 | 1.17% | 8.4 | 1.28% | 0.91 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 577 | 20 | 3.47% | 5.7 | 1.28% | 2.71 | nivalis nights chess tournament | — |
| /tier-list | 551 | 11 | 2.00% | 8.9 | 1.28% | 1.56 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 522 | 10 | 1.92% | 12.1 | 0.63% | 3.02 | nivalis nights secrets | — |
| /guides/manager-restock-guide | 498 | 3 | 0.60% | 11.1 | 0.63% | 0.95 | nivalis nights venue supply target | — |
| /guides/save-guide | 490 | 2 | 0.41% | 5.9 | 1.28% | 0.32 | nivalis nights save location | 改 title/description |
| /guides/npc-relationships-guide | 431 | 9 | 2.09% | 11.4 | 0.63% | 3.29 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 314 | 4 | 1.27% | 8.3 | 1.28% | 0.99 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 298 | 17 | 5.70% | 9.1 | 1.28% | 4.45 | nivalis nights retirement party | — |
| /faq | 102 | 0 | 0.00% | 30.9 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 101 | 8 | 7.92% | 5.6 | 1.28% | 6.19 | nivalis nights hide and seek | — |

