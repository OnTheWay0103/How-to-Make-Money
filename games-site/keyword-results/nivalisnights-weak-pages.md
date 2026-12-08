# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3811 | 26 | 0.68% | 11.2 | 0.64% | 1.07 | nivalis nights | — |
| /guides | 3348 | 19 | 0.57% | 13.6 | 0.64% | 0.89 | nivalis nights character creation | — |
| /guides/beginner-guide | 3252 | 14 | 0.43% | 13.1 | 0.64% | 0.68 | nivalis | — |
| /guides/day-night-cycle-guide | 2727 | 28 | 1.03% | 6.7 | 1.44% | 0.71 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 2107 | 13 | 0.62% | 6.1 | 1.44% | 0.43 | cloudpunk sequel | 改 title/description |
| /guides/photo-mode-snapshot-quest-guide | 1594 | 35 | 2.20% | 4.9 | 1.44% | 1.52 | nivalis nights snapshot quest | — |
| /guides/best-business-guide | 1282 | 20 | 1.56% | 7.8 | 1.44% | 1.08 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1024 | 33 | 3.22% | 6.0 | 1.44% | 2.24 | nivalis nights honeycomb no customers | — |
| /guides/how-long-to-beat-guide | 968 | 8 | 0.83% | 5.9 | 1.44% | 0.57 | nivalis nights how long to beat | — |
| /guides/cooking-recipes-rotten-food-guide | 963 | 8 | 0.83% | 7.9 | 1.44% | 0.58 | nivalis nights rotten food | — |
| /guides/apartment-customization-guide | 605 | 7 | 1.16% | 8.4 | 1.44% | 0.80 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 572 | 18 | 3.15% | 5.6 | 1.44% | 2.19 | nivalis nights chess tournament | — |
| /tier-list | 549 | 11 | 2.00% | 8.9 | 1.44% | 1.39 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 534 | 10 | 1.87% | 12.1 | 0.64% | 2.94 | nivalis nights secrets | — |
| /guides/manager-restock-guide | 508 | 3 | 0.59% | 11.0 | 0.64% | 0.93 | nivalis nights venue supply target | — |
| /guides/save-guide | 487 | 2 | 0.41% | 5.9 | 1.44% | 0.29 | nivalis nights save location | 改 title/description |
| /guides/npc-relationships-guide | 431 | 7 | 1.62% | 11.4 | 0.64% | 2.55 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 303 | 4 | 1.32% | 8.4 | 1.44% | 0.92 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 298 | 17 | 5.70% | 9.1 | 1.44% | 3.96 | nivalis nights retirement party | — |
| /guides/hide-and-seek-quest-guide | 101 | 8 | 7.92% | 5.6 | 1.44% | 5.50 | nivalis nights hide and seek | — |
| /faq | 100 | 0 | 0.00% | 30.7 | — | — | is nivalis nights multiplayer | 样本不足 |

